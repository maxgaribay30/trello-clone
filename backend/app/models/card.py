from sqlalchemy import Column, Integer, String, Text, ForeignKey, DateTime, func
from sqlalchemy.orm import relationship
from app.database import Base


class Card(Base):
    """Represents a task card inside a list."""
    __tablename__ = "cards"

    id = Column(Integer, primary_key=True, index=True)
    title = Column(String, nullable=False)
    description = Column(Text, nullable=True)
    position = Column(Integer, nullable=False, default=0)  # For ordering within a list
    label_color = Column(String, nullable=True)             # Optional color label
    due_date = Column(DateTime(timezone=True), nullable=True)
    list_id = Column(Integer, ForeignKey("lists.id"), nullable=False)
    created_at = Column(DateTime(timezone=True), server_default=func.now())

    # Relationships
    list = relationship("BoardList", back_populates="cards")
