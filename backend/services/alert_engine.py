from datetime import datetime, timezone, timedelta
from db.mongo import mongo
from services.product_proxy import ProductProxy

class AlertEngine:
    @staticmethod
    def refresh_alerts():
        clients = list(mongo.clients.find({"status": "active"}))
        global_settings = mongo.settings.find_one() or {
            "expiry_warn_days": 30,
            "low_activity_threshold": 5,
            "limit_warn_percent": 80
        }

        now = datetime.now(timezone.utc)
        processed_alert_ids = []

        for client in clients:
            client_id = client['client_id']
            # Per-client config or global
            config = client.get('alert_config', global_settings)
            
            for product_name in ['urologiq', 'corsight']:
                product_data = client.get('products', {}).get(product_name, {})
                if not product_data.get('active'):
                    continue

                # 1. Check Expiry
                sub = product_data.get('subscription', {})
                expiry_date = sub.get('expiry_date')
                if expiry_date:
                    if isinstance(expiry_date, str):
                        expiry_date = datetime.fromisoformat(expiry_date.replace('Z', '+00:00'))
                    
                    days_left = (expiry_date - now).days
                    if days_left <= config.get('expiry_warn_days', 30):
                        alert_data = {
                            "client_id": client_id,
                            "product": product_name,
                            "type": "expiring_subscription",
                            "severity": "critical" if days_left <= 7 else "warning",
                            "message": f"Subscription for {product_name.upper()} expires in {days_left} days",
                            "resolved": False,
                            "created_at": now
                        }
                        AlertEngine._upsert_alert(alert_data, processed_alert_ids)

                # 2. Check Low Activity (last 7 days)
                avg_daily = ProductProxy.get_avg_daily_cases(product_name, client_id, 7)
                if avg_daily < config.get('low_activity_threshold', 5):
                    alert_data = {
                        "client_id": client_id,
                        "product": product_name,
                        "type": "low_activity",
                        "severity": "warning",
                        "message": f"Low activity detected for {product_name.upper()}: avg {avg_daily:.1f} cases/day",
                        "resolved": False,
                        "created_at": now
                    }
                    AlertEngine._upsert_alert(alert_data, processed_alert_ids)

                # 3. Check Case Limit (Prepaid or Monthly limit)
                mtd_cases = ProductProxy.get_month_to_date_cases(product_name, client_id)
                case_limit = product_data.get('case_limit', 1000)
                usage_percent = (mtd_cases / case_limit) * 100 if case_limit > 0 else 0
                
                if usage_percent >= config.get('limit_warn_percent', 80):
                    alert_data = {
                        "client_id": client_id,
                        "product": product_name,
                        "type": "limit_exceeded",
                        "severity": "critical" if usage_percent >= 100 else "warning",
                        "message": f"Case limit usage for {product_name.upper()} is at {usage_percent:.1f}%",
                        "resolved": False,
                        "created_at": now
                    }
                    AlertEngine._upsert_alert(alert_data, processed_alert_ids)

        # Auto-resolve alerts that are no longer active
        mongo.alerts.update_many(
            {"_id": {"$nin": processed_alert_ids}, "resolved": False},
            {"$set": {"resolved": True, "updated_at": now}}
        )

    @staticmethod
    def _upsert_alert(alert_data, processed_ids):
        # Unique key: client_id + product + type (only if unresolved)
        query = {
            "client_id": alert_data["client_id"],
            "product": alert_data["product"],
            "type": alert_data["type"],
            "resolved": False
        }
        
        existing = mongo.alerts.find_one(query)
        if existing:
            # Update severity/message if changed
            mongo.alerts.update_one(
                {"_id": existing["_id"]},
                {"$set": {
                    "severity": alert_data["severity"],
                    "message": alert_data["message"],
                    "updated_at": alert_data["created_at"]
                }}
            )
            processed_ids.append(existing["_id"])
        else:
            res = mongo.alerts.insert_one(alert_data)
            processed_ids.append(res.inserted_id)
