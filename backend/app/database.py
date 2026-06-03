from sqlalchemy import create_engine
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.orm import sessionmaker
from app.core.config import settings

# The engine is the connection to your PostgreSQL database
engine = create_engine(settings.DATABASE_URL)

# Each request gets its own session (like a transaction)
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)

# All models inherit from this Base class
Base = declarative_base()


def get_db():
    """
    Dependency that provides a DB session per request.
    Automatically closes the session when the request is done.
    """
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()
