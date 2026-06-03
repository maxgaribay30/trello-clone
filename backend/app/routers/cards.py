from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from app.database import get_db
from app.dependencies import get_current_user
from app.models.user import User
from app.models.board import Board
from app.models.list import BoardList
from app.models.card import Card
from app.schemas.board import CardCreate, CardUpdate, CardResponse

router = APIRouter(prefix="/api/lists/{list_id}/cards", tags=["Cards"])


def get_list_or_404(list_id: int, user_id: int, db: Session) -> BoardList:
    """Helper to verify the list exists and belongs to the user's board."""
    board_list = db.query(BoardList).join(Board).filter(
        BoardList.id == list_id,
        Board.owner_id == user_id
    ).first()
    if not board_list:
        raise HTTPException(status_code=404, detail="List not found")
    return board_list


@router.post("/", response_model=CardResponse, status_code=status.HTTP_201_CREATED)
def create_card(
    list_id: int,
    card_data: CardCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    """Add a new card to a list."""
    board_list = get_list_or_404(list_id, current_user.id, db)

    card_count = db.query(Card).filter(Card.list_id == list_id).count()

    new_card = Card(
        **card_data.model_dump(),
        list_id=board_list.id,
        position=card_count
    )
    db.add(new_card)
    db.commit()
    db.refresh(new_card)
    return new_card


@router.patch("/{card_id}", response_model=CardResponse)
def update_card(
    list_id: int,
    card_id: int,
    card_data: CardUpdate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    """
    Update a card's content or move it to a different list.
    To move a card, include list_id in the request body.
    """
    get_list_or_404(list_id, current_user.id, db)

    card = db.query(Card).filter(Card.id == card_id).first()
    if not card:
        raise HTTPException(status_code=404, detail="Card not found")

    for field, value in card_data.model_dump(exclude_unset=True).items():
        setattr(card, field, value)

    db.commit()
    db.refresh(card)
    return card


@router.delete("/{card_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_card(
    list_id: int,
    card_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    """Delete a card."""
    get_list_or_404(list_id, current_user.id, db)

    card = db.query(Card).filter(Card.id == card_id, Card.list_id == list_id).first()
    if not card:
        raise HTTPException(status_code=404, detail="Card not found")

    db.delete(card)
    db.commit()
