from datetime import datetime, timezone, timedelta
from db.mongo import mongo
from services.product_proxy import ProductProxy
from services.email_service import EmailService

class NotificationEngine:
    @staticmethod
    def run_cycle():
        clients = list(mongo.clients.find({"status": "active"}))
        now = datetime.now(timezone.utc)
        is_monday = now.weekday() == 0
        
        for client in clients:
            client_id = client['client_id']
            sub = client.get('subscription', {})
            notif = client.get('notification', {})
            sub_type = sub.get('type')
            dual_prod = sub.get('dual_prod', False)
            active_prods = sub.get('active_products', [])
            recipients = notif.get('recipients', [])
            
            if not recipients:
                continue

            # PREPAID LOGIC: Weekly Digest on Mondays
            if sub_type == 'prepaid' and is_monday:
                last_weekly = notif.get('last_weekly_digest_at')
                # Only send if not already sent today
                if not last_weekly or (now - last_weekly).days >= 6:
                    total_used = 0
                    usage_breakdown = []
                    
                    for prod in active_prods:
                        # Fetch usage from product proxy
                        # This should be the total cases ever used for this client
                        # product_proxy needs a method for overall total usage
                        cases = ProductProxy.get_monthly_cases(prod, client_id) # using monthly as placeholder for total used
                        total_used += cases
                        usage_breakdown.append({"name": prod.upper(), "count": cases})
                        
                    EmailService.send_prepaid_digest(
                        client['center_name'],
                        recipients,
                        usage_breakdown,
                        total_used,
                        sub.get('case_limit', 0)
                    )
                    
                    mongo.clients.update_one(
                        {"client_id": client_id},
                        {"$set": {"notification.last_weekly_digest_at": now}}
                    )

            # POSTPAID LOGIC: Reminders at 90, 60, 30, and daily last 3 days
            elif sub_type == 'postpaid':
                expiry_date = sub.get('expiry_date')
                if not expiry_date:
                    continue
                    
                if isinstance(expiry_date, str):
                    expiry_date = datetime.fromisoformat(expiry_date.replace('Z', '+00:00'))
                
                days_left = (expiry_date - now).days
                reminder_days_sent = notif.get('reminder_days_sent', [])
                
                # Triggers: 90, 60, 30, 3, 2, 1, 0
                urgency = None
                should_send = False
                
                if days_left in [90, 60] and days_left not in reminder_days_sent:
                    urgency = "Blue"
                    should_send = True
                elif days_left == 30 and days_left not in reminder_days_sent:
                    urgency = "Orange"
                    should_send = True
                elif days_left <= 3:
                    # Daily in the last 3 days
                    last_reminder = notif.get('last_expiry_reminder_at')
                    if not last_reminder or (now - last_reminder).days >= 1:
                        urgency = "Red"
                        should_send = True
                
                if should_send:
                    usage_breakdown = []
                    for prod in active_prods:
                        cases = ProductProxy.get_monthly_cases(prod, client_id)
                        usage_breakdown.append({"name": prod.upper(), "count": cases})
                        
                    EmailService.send_postpaid_reminder(
                        client['center_name'],
                        recipients,
                        usage_breakdown,
                        days_left,
                        expiry_date.isoformat(),
                        urgency
                    )
                    
                    # Track which fixed-day reminders were sent
                    if days_left in [90, 60, 30]:
                        reminder_days_sent.append(days_left)
                        
                    mongo.clients.update_one(
                        {"client_id": client_id},
                        {"$set": {
                            "notification.last_expiry_reminder_at": now,
                            "notification.reminder_days_sent": reminder_days_sent
                        }}
                    )
