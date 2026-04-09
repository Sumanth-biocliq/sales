from flask import Blueprint, request, jsonify
from db.mongo import mongo
from middleware.auth import require_auth
from services.product_proxy import ProductProxy

usage_bp = Blueprint('usage', __name__)

@usage_bp.before_request
def before_request():
    require_auth()

@usage_bp.route('/<client_id>/usage', methods=['GET'])
def get_aggregated_usage(client_id):
    client = mongo.clients.find_one({'client_id': client_id})
    if not client:
        return jsonify({"error": True, "message": "Client not found", "code": 404}), 404
        
    days = int(request.args.get('days', 30))
    result = {
        "client_id": client_id,
        "period_days": days,
        "urologiq": {"total_cases": 0, "daily": []},
        "corsight": {"total_cases": 0, "daily": []}
    }
    
    for product in ['urologiq', 'corsight']:
        if client.get('products', {}).get(product, {}).get('active'):
            result[product] = ProductProxy.get_daily_usage(product, client_id, days)
            
    return jsonify(result)

@usage_bp.route('/<client_id>/usage/daily', methods=['GET'])
def get_daily_breakdown(client_id):
    client = mongo.clients.find_one({'client_id': client_id})
    if not client:
        return jsonify({"error": True, "message": "Client not found", "code": 404}), 404
        
    days = int(request.args.get('days', 7))
    product = request.args.get('product')
    
    if not product or product not in ['urologiq', 'corsight']:
        return jsonify({"error": True, "message": "Product is required", "code": 400}), 400
        
    if not client.get('products', {}).get(product, {}).get('active'):
        return jsonify({"error": True, "message": "Product is not active for this client", "code": 400}), 400
        
    usage = ProductProxy.get_daily_usage(product, client_id, days)
    return jsonify(usage)
