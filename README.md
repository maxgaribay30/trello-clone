# TaskFlow — Trello-Inspired Project Board

A full-stack project management application built with **FastAPI**, **React**, and **PostgreSQL**. Users can create boards, organize tasks into columns, and manage cards with labels and descriptions.

> Built as a portfolio project to demonstrate full-stack development skills: REST API design, JWT authentication, relational databases, and React state management.

---

## Features

- **Authentication** — Register and log in with JWT-based sessions
- **Boards** — Create multiple project boards with custom colors
- **Lists (Columns)** — Add and delete columns (e.g. To Do, In Progress, Done)
- **Cards** — Create, edit, label, and delete task cards
- **Persistent Storage** — All data saved to PostgreSQL via SQLAlchemy ORM
- **Protected Routes** — Frontend and backend both enforce authentication

---

## Tech Stack

| Layer | Technology |
|---|---|
| **Frontend** | React 18, React Router v6, CSS Modules |
| **Backend** | FastAPI, Python 3.11+ |
| **Database** | PostgreSQL |
| **ORM** | SQLAlchemy 2.0 + Alembic (migrations) |
| **Auth** | JWT (python-jose) + bcrypt password hashing |
| **Build Tool** | Vite |

---

## Project Structure

```
trello-clone/
├── backend/
│   ├── app/
│   │   ├── core/          # Config and security utilities
│   │   ├── models/        # SQLAlchemy database models
│   │   ├── schemas/       # Pydantic request/response schemas
│   │   ├── routers/       # API route handlers
│   │   ├── database.py    # DB connection and session
│   │   ├── dependencies.py # Reusable FastAPI dependencies
│   │   └── main.py        # App entry point
│   ├── alembic/           # Database migrations
│   ├── requirements.txt
│   └── .env.example
├── frontend/
│   ├── src/
│   │   ├── components/    # Reusable UI components
│   │   ├── pages/         # Route-level page components
│   │   ├── services/      # API call functions
│   │   ├── context/       # React Context (auth state)
│   │   └── main.jsx       # Entry point
│   ├── package.json
│   └── vite.config.js
├── .gitignore
└── README.md
```

---

## Getting Started

### Prerequisites

- Python 3.11+ (**Note: Python 3.12 users** - this project uses `bcrypt` directly instead `passlib` due to known compatibility issue)
- Node.js 18+
- PostgreSQL (running locally or via Docker)

---

### 1. Clone the Repository

```bash
git clone https://github.com/YOUR_USERNAME/trello-clone.git
cd trello-clone
```

---

### 2. Backend Setup

```bash
cd backend

# Create and activate a virtual environment
python -m venv venv
source venv/bin/activate       # Mac/Linux
venv\Scripts\activate          # Windows

# Install dependencies
pip install -r requirements.txt

# Set up environment variables
cp .env.example .env
# Open .env and fill in your PostgreSQL credentials and a secret key
```

**Edit `.env`:**
```
DATABASE_URL=postgresql://postgres:yourpassword@localhost:5432/trello_clone
SECRET_KEY=some-long-random-string-here
```

**Create the database** (in psql or pgAdmin):
```sql
CREATE DATABASE trello_clone;
```

**Start the backend:**
```bash
uvicorn app.main:app --reload
```

The API will be running at `http://localhost:8000`.
Interactive API docs available at `http://localhost:8000/docs`.

---

### 3. Frontend Setup

```bash
cd ../frontend

# Install dependencies
npm install

# Start the dev server
npm run dev
```

The app will be running at `http://localhost:5173`.

---

## API Endpoints

| Method | Endpoint | Description | Auth |
|---|---|---|---|
| POST | `/api/auth/register` | Create a new account | N |
| POST | `/api/auth/login` | Log in, receive JWT | N |
| GET | `/api/boards/` | Get all boards for user | Y |
| POST | `/api/boards/` | Create a board | Y |
| GET | `/api/boards/{id}` | Get board with lists + cards | Y |
| PATCH | `/api/boards/{id}` | Update board | Y |
| DELETE | `/api/boards/{id}` | Delete board | Y |
| POST | `/api/boards/{id}/lists/` | Add a list to a board | Y |
| PATCH | `/api/boards/{id}/lists/{list_id}` | Update a list | Y |
| DELETE | `/api/boards/{id}/lists/{list_id}` | Delete a list | Y |
| POST | `/api/lists/{id}/cards/` | Add a card to a list | Y |
| PATCH | `/api/lists/{id}/cards/{card_id}` | Update a card | Y |
| DELETE | `/api/lists/{id}/cards/{card_id}` | Delete a card | Y |

---

## Database Schema

```
users
  id, email, username, hashed_password, created_at

boards
  id, title, description, background_color, owner_id (FK → users), created_at

lists
  id, title, position, board_id (FK → boards), created_at

cards
  id, title, description, position, label_color, due_date, list_id (FK → lists), created_at
```

---

## Potential Improvements

- [ ] Drag-and-drop card reordering (react-beautiful-dnd)
- [ ] Board member collaboration and sharing
- [ ] Card due date reminders via email
- [ ] File attachments per card
- [ ] Activity log / audit trail
- [ ] Dark/light theme toggle
- [ ] Deploy backend to Render, frontend to Vercel
- [x] Fixed bcrypt/passlib incompatibility with Python 3.12
---

