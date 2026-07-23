from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.database import get_db
from app import crud

router = APIRouter()


@router.get("/history")
def complaint_history(db: Session = Depends(get_db)):

    return crud.get_complaints(db)
