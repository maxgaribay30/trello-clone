import os
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.database import engine
from app.models import User, Board, BoardList, Card  # noqa: registers models with SQLAlchemy
from app.routers import auth, boards, lists, cards

# Create all database tables on startup
# In production, use Alembic migrations instead
from app.database import Base
Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="Trello Clone API",
    description="A project management API built with FastAPI and PostgreSQL",
    version="1.0.0",
)

# Allow the React frontend (running on port 5173) to talk to this API
ALLOWED_ORIGINS = os.getenv("ALLOWED_ORIGINS", "http://localhost:5173").split(",")
app.add_middleware(
    CORSMiddleware,
    allow_origins=ALLOWED_ORIGINS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Register all routers
app.include_router(auth.router)
app.include_router(boards.router)
app.include_router(lists.router)
app.include_router(cards.router)


@app.get("/")
def root():
    return {"message": "Trello Clone API is running. Visit /docs for the API documentation."}
