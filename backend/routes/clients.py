from flask import Blueprint, request, jsonify
from db.mongo import mongo
from middleware.auth import require_auth
from datetime import datetime, timezone
import uuid

clients_bp = Blueprint('clients', __name__)

@clients_bp.before_request
def before_request():
    require_auth()

@clients_bp.route('', methods=['GET'])
def list_clients():
    product = request.args.get('product')
    status = request.args.get('status')
    search = request.args.get('search')
    
    query = {}
    if status:
        query['status'] = status
    if product:
        query[f'products.{product}.active'] = True
    if search:
        query['$or'] = [
            {'center_name': {'$regex': search, '$options': 'i'}},
            {'city': {'$regex': search, '$options': 'i'}}
        ]
    
    clients = list(mongo.clients.find(query, {'_id': 0}))
    
    # Aggregated stats for the response
    total = mongo.clients.count_documents({})
    active = mongo.clients.count_documents({'status': 'active'})
    inactive = mongo.clients.count_documents({'status': 'inactive'})
    
    return jsonify({
        "clients": clients,
        "total": total,
        "active": active,
        "inactive": inactive
    })

@clients_bp.route('', methods=['POST'])
def create_client():
    data = request.json
    now = datetime.now(timezone.utc)
    
    new_client = {
        "client_id": str(uuid.uuid4()),
        "center_name": data.get('center_name'),
        "city": data.get('city'),
        "state": data.get('state', ''),
        "country": data.get('country', 'India'),
        "contact": data.get('contact', {}),
        "subscription": {
            "type": data.get('subscription', {}).get('type', 'prepaid'),
            "dual_prod": data.get('subscription', {}).get('dual_prod', False),
            "active_products": data.get('subscription', {}).get('active_products', ['urologiq']),
            "case_limit": data.get('subscription', {}).get('case_limit', 1000),
            "start_date": data.get('subscription', {}).get('start_date', now.isoformat()),
            "expiry_date": data.get('subscription', {}).get('expiry_date'),
            "plan_name": data.get('subscription', {}).get('plan_name', 'Standard')
        },
        "notification": {
            "recipients": data.get('notification', {}).get('recipients', []),
            "last_weekly_digest_at": None,
            "last_expiry_reminder_at": None,
            "reminder_days_sent": []
        },
        "status": data.get('status', 'active'),
        "onboarding_date": now,
        "created_at": now,
        "updated_at": now
    }
    
    mongo.clients.insert_one(new_client)
    del new_client['_id']
    return jsonify(new_client), 201

@clients_bp.route('/<client_id>', methods=['GET'])
def get_client(client_id):
    client = mongo.clients.find_one({'client_id': client_id}, {'_id': 0})
    if not client:
        return jsonify({"error": True, "message": "Client not found", "code": 404}), 404
    return jsonify(client)

@clients_bp.route('/<client_id>', methods=['PUT'])
def update_client(client_id):
    data = request.json
    data['updated_at'] = datetime.now(timezone.utc)
    
    res = mongo.clients.update_one(
        {'client_id': client_id},
        {'$set': data}
    )
    
    if res.matched_count == 0:
        return jsonify({"error": True, "message": "Client not found", "code": 404}), 404
        
    updated = mongo.clients.find_one({'client_id': client_id}, {'_id': 0})
    return jsonify(updated)

@clients_bp.route('/<client_id>', methods=['DELETE'])
def delete_client(client_id):
    res = mongo.clients.delete_one({'client_id': client_id})
    if res.deleted_count == 0:
        return jsonify({"error": True, "message": "Client not found", "code": 404}), 404
    return jsonify({"message": "Client deleted successfully"})

@clients_bp.route('/<client_id>/deactivate', methods=['PATCH'])
def deactivate_client(client_id):
    res = mongo.clients.update_one(
        {'client_id': client_id},
        {'$set': {'status': 'inactive', 'updated_at': datetime.now(timezone.utc)}}
    )
    if res.matched_count == 0:
        return jsonify({"error": True, "message": "Client not found", "code": 404}), 404
    return jsonify({"message": "Client deactivated"})
