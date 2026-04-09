import os
from dotenv import load_dotenv

load_dotenv()

class Config:
    MONGO_URI = os.getenv("MONGO_URI", "mongodb://localhost:27017")
    ADMIN_API_KEY = os.getenv("ADMIN_API_KEY", "your-secret-key-here")
    UROLOGIQ_API_URL = os.getenv("UROLOGIQ_API_URL", "http://localhost:5001")
    CORSIGHT_API_URL = os.getenv("CORSIGHT_API_URL", "https://your-corsight-domain.com")
    DB_NAME = "biocliq_admin"
