from flask import Blueprint, request, jsonify
from db.mongo import mongo
from middleware.auth import require_auth
from datetime import datetime, timezone

settings_bp = Blueprint('settings', __name__)

@settings_bp.before_request
def before_request():
    require_auth()

@settings_bp.route('', methods=['GET'])
def get_global_settings():
    settings = mongo.settings.find_one({}, {'_id': 0})
    if not settings:
        # Default global settings
        return jsonify({
            "expiry_warn_days": 30,
            "low_activity_threshold": 5,
            "limit_warn_percent": 80
        })
    return jsonify(settings)

@settings_bp.route('', methods=['PUT'])
def update_global_settings():
    data = request.json
    now = datetime.now(timezone.utc)
    
    # Update or insert single global document
    res = mongo.settings.update_one(
        {}, 
        {'$set': {
            "expiry_warn_days": data.get('expiry_warn_days', 30),
            "low_activity_threshold": data.get('low_activity_threshold', 5),
            "limit_warn_percent": data.get('limit_warn_percent', 80),
            "updated_at": now
        }},
        upsert=True
    )
    
    updated = mongo.settings.find_one({}, {'_id': 0})
    return jsonify(updated)
