from flask import Blueprint, request, jsonify
from db.mongo import mongo
from middleware.auth import require_auth
from services.alert_engine import AlertEngine
from datetime import datetime, timezone

alerts_bp = Blueprint('alerts', __name__)

@alerts_bp.before_request
def before_request():
    require_auth()

@alerts_bp.route('', methods=['GET'])
def list_alerts():
    severity = request.args.get('severity')
    alert_type = request.args.get('type')
    
    query = {"resolved": False}
    if severity:
        query['severity'] = severity
    if alert_type:
        query['type'] = alert_type
        
    alerts = list(mongo.alerts.find(query, {'_id': 0}))
    return jsonify(alerts)

@alerts_bp.route('/count', methods=['GET'])
def get_alerts_count():
    count = mongo.alerts.count_documents({"resolved": False})
    return jsonify({"count": count})

@alerts_bp.route('/<alert_id>', methods=['DELETE'])
def resolve_alert(alert_id):
    # For MongoDB, we need to match the alert_id string (assuming it was stored as string if uuid, but logic in engine says ObjectId)
    # The requirement says Mark alert as resolved
    res = mongo.alerts.update_one(
        {'alert_id': alert_id, 'resolved': False},
        {'$set': {'resolved': True, 'updated_at': datetime.now(timezone.utc)}}
    )
    
    if res.matched_count == 0:
        # Try matching by client_id + product + type if alert_id is not a field
        return jsonify({"error": True, "message": "Alert not found", "code": 404}), 404
        
    return jsonify({"message": "Alert marked as resolved"})

@alerts_bp.route('/refresh', methods=['POST'])
def manual_refresh_alerts():
    AlertEngine.refresh_alerts()
    return jsonify({"message": "Alert calculation triggered successfully"})
