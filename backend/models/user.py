from datetime import datetime
import bcrypt
from pymongo.errors import DuplicateKeyError
from db import get_db

_db = get_db()
_users = _db.get_collection('users')

# Ensure unique index on email
try:
    _users.create_index('email', unique=True)
except Exception:
    pass


def hash_password(password: str) -> str:
    return bcrypt.hashpw(password.encode('utf-8'), bcrypt.gensalt()).decode('utf-8')


def verify_password_hash(password_hash: str, password: str) -> bool:
    try:
        return bcrypt.checkpw(password.encode('utf-8'), password_hash.encode('utf-8'))
    except Exception:
        return False


def create_user(name: str, email: str, password: str | None = None, password_hash: str | None = None, role: str = 'user') -> dict:
    """Create a new user. Accepts either a raw `password` or a pre-computed `password_hash`.

    Returns the inserted user document (without password_hash) on success.
    Raises ValueError on duplicate email or invalid input.
    """
    if role not in ('user', 'admin'):
        raise ValueError('role must be "user" or "admin"')

    if password is None and password_hash is None:
        raise ValueError('password is required')

    if password_hash is None:
        password_hash = hash_password(password)

    now = datetime.utcnow()
    doc = {
        'name': name,
        'email': email.lower(),
        'password_hash': password_hash,
        'role': role,
        'created_at': now,
    }
    try:
        result = _users.insert_one(doc)
    except DuplicateKeyError:
        raise ValueError('email already exists')

    doc['_id'] = result.inserted_id
    doc.pop('password_hash', None)
    return doc


def get_user_by_email(email: str) -> dict | None:
    return _users.find_one({'email': email.lower()})


def authenticate_user(email: str, password: str) -> dict | None:
    user = get_user_by_email(email)
    if not user:
        return None

    if not verify_password_hash(user.get('password_hash', ''), password):
        return None

    user.pop('password_hash', None)
    return user
