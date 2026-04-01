import os
from dotenv import load_dotenv

load_dotenv()


class Config:
    # Detect Vercel serverless environment
    IS_VERCEL = os.environ.get("VERCEL", "").lower() in ("1", "true")

    # Require SECRET_KEY in production; allow a development fallback locally.
    SECRET_KEY = os.environ.get("SECRET_KEY")
    if not SECRET_KEY:
        if os.environ.get("FLASK_ENV", "").lower() == "production" or IS_VERCEL:
            raise RuntimeError(
                "SECRET_KEY must be set in production (see .env.example)"
            )
        # Development fallback (safe only on local machines)
        SECRET_KEY = "dev-secret-key-change-this"

    # Database URL (use DATABASE_URL env var when provided).
    # On Vercel the project root is read-only, so default SQLite goes to /tmp/.
    _default_db = (
        "sqlite:////tmp/thuwala.db"
        if IS_VERCEL
        else "sqlite:///" + os.path.join(os.path.dirname(__file__), "thuwala.db")
    )
    SQLALCHEMY_DATABASE_URI = os.environ.get("DATABASE_URL", _default_db)

    # Database connection pooling for production (especially Vercel with Postgres)
    SQLALCHEMY_ENGINE_OPTIONS = {
        "pool_size": int(os.environ.get("DB_POOL_SIZE", 5)),
        "pool_recycle": int(os.environ.get("DB_POOL_RECYCLE", 280)),
        "pool_pre_ping": os.environ.get("DB_POOL_PRE_PING", "True").lower() == "true",
    }

    SQLALCHEMY_TRACK_MODIFICATIONS = False

    # Upload folder configuration
    UPLOAD_FOLDER = os.environ.get("UPLOAD_FOLDER", "static/uploads")
    MAX_CONTENT_LENGTH = int(os.environ.get("MAX_CONTENT_LENGTH", 16 * 1024 * 1024))
    ALLOWED_EXTENSIONS = set(
        os.environ.get(
            "ALLOWED_EXTENSIONS",
            "png,jpg,jpeg,gif,webp,svg,bmp,tiff,tif,ico,avif,heic,heif",
        ).split(",")
    )

    # Email configuration
    MAIL_SERVER = os.environ.get("MAIL_SERVER", "smtp.gmail.com")
    MAIL_PORT = int(os.environ.get("MAIL_PORT", 587))
    MAIL_USE_TLS = os.environ.get("MAIL_USE_TLS", "True").lower() == "true"
    MAIL_USERNAME = os.environ.get("MAIL_USERNAME", "")
    MAIL_PASSWORD = os.environ.get("MAIL_PASSWORD", "")
    MAIL_DEFAULT_SENDER = os.environ.get("MAIL_DEFAULT_SENDER", "noreply@thuwalaco.com")

    # Password reset settings
    PASSWORD_RESET_TOKEN_EXPIRE_HOURS = int(
        os.environ.get("PASSWORD_RESET_TOKEN_EXPIRE_HOURS", 24)
    )
    SECURITY_PASSWORD_SALT = os.environ.get("SECURITY_PASSWORD_SALT")
    if not SECURITY_PASSWORD_SALT:
        if os.environ.get("FLASK_ENV", "").lower() == "production" or IS_VERCEL:
            raise RuntimeError(
                "SECURITY_PASSWORD_SALT must be set in production (see .env.example)"
            )
        SECURITY_PASSWORD_SALT = "password-reset-salt-change-this"

    # Admin user configuration (used only on first initialization)
    ADMIN_USERNAME = os.environ.get("ADMIN_USERNAME", "admin")
    ADMIN_EMAIL = os.environ.get("ADMIN_EMAIL", "admin@thuwalaco.com")

    # CRITICAL: Admin password should be set via environment variable
    ADMIN_PASSWORD = os.environ.get("ADMIN_PASSWORD")
    if not ADMIN_PASSWORD:
        if os.environ.get("FLASK_ENV", "").lower() == "production" or IS_VERCEL:
            raise RuntimeError(
                "ADMIN_PASSWORD must be set in production (see .env.example)"
            )
        # Development fallback (strong warning to change)
        ADMIN_PASSWORD = "ChangeMe@Dev123"

    # WhatsApp integration (for Vercel / no-database deployments)
    # Set WHATSAPP_ENABLED=true to redirect contact-form submissions to WhatsApp.
    WHATSAPP_ENABLED = os.environ.get("WHATSAPP_ENABLED", "true").lower() == "true"
    WHATSAPP_NUMBER = os.environ.get("WHATSAPP_NUMBER", "265887873006")

    # Rate limiting configuration
    CONTACT_RATE_LIMIT = int(os.environ.get("CONTACT_RATE_LIMIT", 1))  # per minute
    LOGIN_RATE_LIMIT = int(os.environ.get("LOGIN_RATE_LIMIT", 5))  # per hour
    PASSWORD_RESET_RATE_LIMIT = int(
        os.environ.get("PASSWORD_RESET_RATE_LIMIT", 3)
    )  # per hour

    # Account lockout settings
    MAX_LOGIN_ATTEMPTS = int(os.environ.get("MAX_LOGIN_ATTEMPTS", 5))
    LOGIN_LOCKOUT_DURATION = int(
        os.environ.get("LOGIN_LOCKOUT_DURATION", 15)
    )  # minutes

    # Logging configuration
    LOG_LEVEL = os.environ.get("LOG_LEVEL", "INFO")
    REQUEST_LOGGING = os.environ.get("REQUEST_LOGGING", "True").lower() == "true"
    LOG_FILE = os.environ.get("LOG_FILE", None)

    # Session configuration
    SESSION_TIMEOUT = int(
        os.environ.get("SESSION_TIMEOUT", 1440)
    )  # minutes (24 hours default)
