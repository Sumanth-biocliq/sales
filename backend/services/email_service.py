import os
from datetime import datetime

class EmailService:
    @staticmethod
    def send_prepaid_digest(client_name, recipients, product_usage, total_used, limit):
        """
        product_usage: list of dicts {"name": "UROLOGIQ", "count": 120}
        """
        # Logic for color escalation
        usage_percent = (total_used / limit) * 100 if limit > 0 else 0
        color = "green"
        if usage_percent >= 90: color = "red"
        elif usage_percent >= 75: color = "orange"
        
        print(f"--- EMAIL SENT (PREPAID DIGEST) ---")
        print(f"To: {recipients}")
        print(f"Client: {client_name}")
        print(f"Usage: {product_usage}")
        print(f"Quota: {total_used}/{limit} ({usage_percent:.1f}%)")
        print(f"Color: {color}")
        print(f"------------------------------------")
        return True

    @staticmethod
    def send_postpaid_reminder(client_name, recipients, product_usage, days_left, expiry_date, urgency):
        """
        urgency: "Blue" (90/60d), "Orange" (30d), "Red" (<=3d)
        """
        print(f"--- EMAIL SENT (POSTPAID REMINDER) ---")
        print(f"To: {recipients}")
        print(f"Client: {client_name}")
        print(f"Days Left: {days_left} (Urgency: {urgency})")
        print(f"Expiry: {expiry_date}")
        print(f"Usage so far: {product_usage}")
        print(f"---------------------------------------")
        return True
