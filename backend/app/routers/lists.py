from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from app.database import get_db
from app.dependencies import get_current_user
from app.models.user import User
from app.models.board import Board
from app.models.list import BoardList
from app.schemas.board import ListCreate, ListUpdate, ListResponse

router = APIRouter(prefix="/api/boards/{board_id}/lists", tags=["Lists"])


def get_board_or_404(board_id: int, user_id: int, db: Session) -> Board:
    """Helper to fetch a board and verify ownership."""
    board = db.query(Board).filter(
        Board.id == board_id,
        Board.owner_id == user_id
    ).first()
    if not board:
        raise HTTPException(status_code=404, detail="Board not found")
    return board


@router.post("/", response_model=ListResponse, status_code=status.HTTP_201_CREATED)
def create_list(
    board_id: int,
    list_data: ListCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    """Add a new column/list to a board."""
    board = get_board_or_404(board_id, current_user.id, db)

    # Position the new list at the end
    list_count = db.query(BoardList).filter(BoardList.board_id == board_id).count()

    new_list = BoardList(
        title=list_data.title,
        board_id=board.id,
        position=list_count
    )
    db.add(new_list)
    db.commit()
    db.refresh(new_list)
    return new_list


@router.patch("/{list_id}", response_model=ListResponse)
def update_list(
    board_id: int,
    list_id: int,
    list_data: ListUpdate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    """Rename a list or change its position."""
    get_board_or_404(board_id, current_user.id, db)

    board_list = db.query(BoardList).filter(
        BoardList.id == list_id,
        BoardList.board_id == board_id
    ).first()

    if not board_list:
        raise HTTPException(status_code=404, detail="List not found")

    for field, value in list_data.model_dump(exclude_unset=True).items():
        setattr(board_list, field, value)

    db.commit()
    db.refresh(board_list)
    return board_list


@router.delete("/{list_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_list(
    board_id: int,
    list_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    """Delete a list and all its cards."""
    get_board_or_404(board_id, current_user.id, db)

    board_list = db.query(BoardList).filter(
        BoardList.id == list_id,
        BoardList.board_id == board_id
    ).first()

    if not board_list:
        raise HTTPException(status_code=404, detail="List not found")

    db.delete(board_list)
    db.commit()
