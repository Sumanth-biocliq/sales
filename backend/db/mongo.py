from pymongo import MongoClient
from config import Config

class MongoDB:
    _instance = None

    def __new__(cls):
        if cls._instance is None:
            cls._instance = super(MongoDB, cls).__new__(cls)
            cls._instance.client = MongoClient(Config.MONGO_URI)
            cls._instance.db = cls._instance.client[Config.DB_NAME]
        return cls._instance

    @property
    def clients(self):
        return self.db.clients

    @property
    def alerts(self):
        return self.db.alerts

    @property
    def settings(self):
        return self.db.settings

    @property
    def admins(self):
        return self.db.admins

mongo = MongoDB()
