from pymongo import MongoClient
import os

# Configure via environment variables; sensible defaults for local dev
MONGO_URI = os.getenv("MONGO_URI", "mongodb://localhost:27017")
MONGO_DB = os.getenv("MONGO_DB", "symptocare")

client = MongoClient(MONGO_URI)
db = client.get_database(MONGO_DB)

def get_db():
    """Return the configured database object."""
    return db
