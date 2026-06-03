from pydantic import BaseModel
from datetime import datetime
from typing import Optional, List


# ─── Card Schemas ────────────────────────────────────────────────────────────

class CardCreate(BaseModel):
    title: str
    description: Optional[str] = None
    label_color: Optional[str] = None
    due_date: Optional[datetime] = None


class CardUpdate(BaseModel):
    title: Optional[str] = None
    description: Optional[str] = None
    label_color: Optional[str] = None
    due_date: Optional[datetime] = None
    position: Optional[int] = None
    list_id: Optional[int] = None  # For moving a card to a different list


class CardResponse(BaseModel):
    id: int
    title: str
    description: Optional[str]
    position: int
    label_color: Optional[str]
    due_date: Optional[datetime]
    list_id: int
    created_at: datetime

    class Config:
        from_attributes = True


# ─── List Schemas ─────────────────────────────────────────────────────────────

class ListCreate(BaseModel):
    title: str


class ListUpdate(BaseModel):
    title: Optional[str] = None
    position: Optional[int] = None


class ListResponse(BaseModel):
    id: int
    title: str
    position: int
    board_id: int
    cards: List[CardResponse] = []
    created_at: datetime

    class Config:
        from_attributes = True


# ─── Board Schemas ────────────────────────────────────────────────────────────

class BoardCreate(BaseModel):
    title: str
    description: Optional[str] = None
    background_color: Optional[str] = "#0079BF"


class BoardUpdate(BaseModel):
    title: Optional[str] = None
    description: Optional[str] = None
    background_color: Optional[str] = None


class BoardResponse(BaseModel):
    id: int
    title: str
    description: Optional[str]
    background_color: str
    owner_id: int
    lists: List[ListResponse] = []
    created_at: datetime

    class Config:
        from_attributes = True


class BoardSummary(BaseModel):
    """Lightweight board info for the home page grid."""
    id: int
    title: str
    description: Optional[str]
    background_color: str
    created_at: datetime

    class Config:
        from_attributes = True
