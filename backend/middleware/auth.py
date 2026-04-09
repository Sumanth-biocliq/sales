import os
from flask import request, abort
from config import Config

def require_auth():
    key = request.headers.get('X-Admin-Key')
    if key != Config.ADMIN_API_KEY:
        abort(401, description="Invalid or missing API key")
