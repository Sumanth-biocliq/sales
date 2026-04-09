import os
import sys
import getpass
from datetime import datetime, timezone
from flask import Flask, jsonify
from flask_cors import CORS
from apscheduler.schedulers.background import BackgroundScheduler
from werkzeug.security import generate_password_hash
from db.mongo import mongo
from routes.clients import clients_bp
from routes.usage import usage_bp
from routes.stats import stats_bp
from routes.alerts import alerts_bp
from routes.settings import settings_bp
from services.alert_engine import AlertEngine
from services.notification_engine import NotificationEngine
from config import Config

def create_app():
    app = Flask(__name__)
    CORS(app)

    # Register Blueprints
    app.register_blueprint(clients_bp, url_prefix='/api/clients')
    app.register_blueprint(usage_bp, url_prefix='/api/clients')
    app.register_blueprint(stats_bp, url_prefix='/api/stats')
    app.register_blueprint(alerts_bp, url_prefix='/api/alerts')
    app.register_blueprint(settings_bp, url_prefix='/api/settings')

    # Generic Error Handler
    @app.errorhandler(401)
    def unauthorized(e):
        return jsonify({
            "error": True,
            "message": "Unauthorized: Invalid API Key",
            "code": 401
        }), 401

    @app.errorhandler(404)
    def not_found(e):
        return jsonify({
            "error": True,
            "message": "Resource not found",
            "code": 404
        }), 404

    @app.errorhandler(500)
    def internal_error(e):
        return jsonify({
            "error": True,
            "message": "Internal server error",
            "code": 500
        }), 500

    # Setup Scheduler
    scheduler = BackgroundScheduler()
    # Alert refresh (every 15 min)
    scheduler.add_job(
        func=AlertEngine.refresh_alerts,
        trigger="interval",
        minutes=15,
        id="alert_refresh_job",
        replace_existing=True
    )
    # Notification refresh (every hour for check)
    scheduler.add_job(
        func=NotificationEngine.run_cycle,
        trigger="interval",
        hours=1,
        id="notification_refresh_job",
        replace_existing=True
    )
    scheduler.start()

    return app

def create_admin_cli():
    print("\n--- BIOCLIQ ADMIN CREDENTIALS GENERATOR ---")
    username = input("Enter Admin Username: ")
    if not username:
        print("Error: Username cannot be empty.")
        return
    
    password = getpass.getpass("Enter Admin Password: ")
    if not password:
        print("Error: Password cannot be empty.")
        return
    
    confirm_password = getpass.getpass("Confirm Admin Password: ")
    if password != confirm_password:
        print("Error: Passwords do not match.")
        return

    # Check if user already exists
    existing = mongo.admins.find_one({"username": username})
    if existing:
        choice = input(f"Admin '{username}' already exists. Overwrite? (y/n): ")
        if choice.lower() != 'y':
            print("Operation cancelled.")
            return

    hashed_password = generate_password_hash(password)
    
    mongo.admins.update_one(
        {"username": username},
        {"$set": {
            "username": username,
            "password": hashed_password,
            "created_at": datetime.now(timezone.utc)
        }},
        upsert=True
    )
    print(f"\nSUCCESS: Admin user '{username}' has been securely saved to MongoDB.")

if __name__ == '__main__':
    if len(sys.argv) > 1 and sys.argv[1] == 'admin':
        create_admin_cli()
    else:
        app = create_app()
        # In development, run on 5000 or specified port
        port = int(os.environ.get("PORT", 5000))
        app.run(host='0.0.0.0', port=port)
