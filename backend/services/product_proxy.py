import requests
from config import Config

class ProductProxy:
    @staticmethod
    def get_daily_usage(product, client_id, days=30):
        base_url = Config.UROLOGIQ_API_URL if product == 'urologiq' else Config.CORSIGHT_API_URL
        try:
            response = requests.get(
                f"{base_url}/admin/cases/daily",
                params={"client_id": client_id, "days": days},
                timeout=5
            )
            if response.status_code == 200:
                return response.json()
            return {"total_cases": 0, "daily": []}
        except Exception:
            return {"total_cases": 0, "daily": []}

    @staticmethod
    def get_today_cases(product, client_id=None):
        base_url = Config.UROLOGIQ_API_URL if product == 'urologiq' else Config.CORSIGHT_API_URL
        endpoint = "/admin/cases/today"
        params = {}
        if client_id:
            params["client_id"] = client_id
        
        try:
            response = requests.get(f"{base_url}{endpoint}", params=params, timeout=5)
            if response.status_code == 200:
                return response.json().get('count', 0)
            return 0
        except Exception:
            return 0

    @staticmethod
    def get_today_all_cases(product):
        base_url = Config.UROLOGIQ_API_URL if product == 'urologiq' else Config.CORSIGHT_API_URL
        try:
            response = requests.get(f"{base_url}/admin/cases/today/all", timeout=5)
            if response.status_code == 200:
                return response.json().get('count', 0)
            return 0
        except Exception:
            return 0

    @staticmethod
    def get_month_to_date_cases(product, client_id):
        base_url = Config.UROLOGIQ_API_URL if product == 'urologiq' else Config.CORSIGHT_API_URL
        try:
            response = requests.get(
                f"{base_url}/admin/cases/month-to-date",
                params={"client_id": client_id},
                timeout=5
            )
            if response.status_code == 200:
                return response.json().get('count', 0)
            return 0
        except Exception:
            return 0

    @staticmethod
    def get_active_clients(product):
        base_url = Config.UROLOGIQ_API_URL if product == 'urologiq' else Config.CORSIGHT_API_URL
        try:
            response = requests.get(f"{base_url}/admin/clients/active", timeout=5)
            if response.status_code == 200:
                return response.json().get('client_ids', [])
            return []
        except Exception:
            return []

    @staticmethod
    def get_monthly_totals(product, client_id, months=3):
        base_url = Config.UROLOGIQ_API_URL if product == 'urologiq' else Config.CORSIGHT_API_URL
        try:
            response = requests.get(
                f"{base_url}/admin/cases/monthly",
                params={"client_id": client_id, "months": months},
                timeout=5
            )
            if response.status_code == 200:
                return response.json().get('monthly_totals', [])
            return []
        except Exception:
            return []

    @staticmethod
    def get_avg_daily_cases(product, client_id, days=7):
        base_url = Config.UROLOGIQ_API_URL if product == 'urologiq' else Config.CORSIGHT_API_URL
        try:
            response = requests.get(
                f"{base_url}/admin/cases/avg",
                params={"client_id": client_id, "days": days},
                timeout=5
            )
            if response.status_code == 200:
                return response.json().get('avg', 0)
            return 0
        except Exception:
            return 0
