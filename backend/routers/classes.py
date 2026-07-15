from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from typing import List
import database
import models
import schemas
import auth

router = APIRouter(prefix="/api/classes", tags=["Classes"])

@router.post("/", response_model=schemas.ClassResponse)
def create_class(
    class_data: schemas.ClassCreate, 
    db: Session = Depends(database.get_db),
    current_user: models.Teacher = Depends(auth.get_current_user)
):
    new_class = models.Class(**class_data.model_dump(), teacher_id=current_user.id)
    db.add(new_class)
    db.commit()
    db.refresh(new_class)
    return new_class

@router.get("/", response_model=List[schemas.ClassResponse])
def get_classes(
    db: Session = Depends(database.get_db),
    current_user: models.Teacher = Depends(auth.get_current_user)
):
    return db.query(models.Class).filter(models.Class.teacher_id == current_user.id).all()

@router.delete("/{class_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_class(
    class_id: int, 
    db: Session = Depends(database.get_db),
    current_user: models.Teacher = Depends(auth.get_current_user)
):
    db_class = db.query(models.Class).filter(models.Class.id == class_id, models.Class.teacher_id == current_user.id).first()
    if not db_class:
        raise HTTPException(status_code=404, detail="Class not found or unauthorized")
    db.delete(db_class)
    db.commit()
    return None
