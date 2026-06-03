from pydantic import BaseModel, EmailStr
from datetime import datetime


class UserCreate(BaseModel):
    """Data required to register a new user."""
    email: EmailStr
    username: str
    password: str


class UserResponse(BaseModel):
    """What we return to the client — never include the password!"""
    id: int
    email: str
    username: str
    created_at: datetime

    class Config:
        from_attributes = True  # Allows reading from SQLAlchemy models


class Token(BaseModel):
    """JWT token returned after login."""
    access_token: str
    token_type: str


class LoginRequest(BaseModel):
    email: str
    password: str
