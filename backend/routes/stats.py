from flask import Blueprint, request, jsonify
from db.mongo import mongo
from middleware.auth import require_auth
from services.product_proxy import ProductProxy
from datetime import datetime, timezone, timedelta

stats_bp = Blueprint('stats', __name__)

@stats_bp.before_request
def before_request():
    require_auth()

@stats_bp.route('/overview', methods=['GET'])
def get_overview_stats():
    now = datetime.now(timezone.utc)
    first_day_of_month = now.replace(day=1, hour=0, minute=0, second=0, microsecond=0)
    
    total_clients = mongo.clients.count_documents({})
    active_clients = mongo.clients.count_documents({'status': 'active'})
    
    cases_today_urologiq = ProductProxy.get_today_cases('urologiq')
    cases_today_corsight = ProductProxy.get_today_cases('corsight')
    cases_today = cases_today_urologiq + cases_today_corsight
    
    expiring_soon = mongo.alerts.count_documents({
        'type': 'expiring_subscription',
        'resolved': False
    })
    
    low_activity = mongo.alerts.count_documents({
        'type': 'low_activity',
        'resolved': False
    })
    
    new_clients_this_month = mongo.clients.count_documents({
        'onboarding_date': {'$gte': first_day_of_month}
    })
    
    return jsonify({
        "total_clients": total_clients,
        "active_clients": active_clients,
        "cases_today": cases_today,
        "cases_today_urologiq": cases_today_urologiq,
        "cases_today_corsight": cases_today_corsight,
        "expiring_soon": expiring_soon,
        "low_activity": low_activity,
        "new_clients_this_month": new_clients_this_month
    })

@stats_bp.route('/daily', methods=['GET'])
def get_global_daily_stats():
    days = int(request.args.get('days', 7))
    # Aggregate daily counts across all active clients for both products
    # Simplified version: sum of totals from all clients
    # In production, this would be a more complex aggregation or pre-calculated cache
    
    clients = list(mongo.clients.find({"status": "active"}))
    aggregated_daily = {} # date -> count
    
    for client in clients:
        client_id = client['client_id']
        for product in ['urologiq', 'corsight']:
            if client.get('products', {}).get(product, {}).get('active'):
                usage = ProductProxy.get_daily_usage(product, client_id, days)
                for entry in usage.get('daily', []):
                    date = entry.get('date')
                    count = entry.get('count', 0)
                    aggregated_daily[date] = aggregated_daily.get(date, 0) + count
                    
    # Sort and format for the frontend
    result = [{"date": d, "count": aggregated_daily[d]} for d in sorted(aggregated_daily.keys())]
    return jsonify(result)
