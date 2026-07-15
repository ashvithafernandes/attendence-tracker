from fastapi import APIRouter, Depends, HTTPException, status
from fastapi.security import OAuth2PasswordRequestForm
from sqlalchemy.orm import Session
from datetime import timedelta
import database
import models
import schemas
import auth

router = APIRouter(prefix="/api/auth", tags=["Auth"])

@router.post("/register", response_model=schemas.TeacherResponse)
def register_teacher(teacher: schemas.TeacherCreate, db: Session = Depends(database.get_db)):
    db_teacher = db.query(models.Teacher).filter(models.Teacher.email == teacher.email).first()
    if db_teacher:
        raise HTTPException(status_code=400, detail="Email already registered")
    
    hashed_password = auth.get_password_hash(teacher.password)
    new_teacher = models.Teacher(
        name=teacher.name,
        email=teacher.email,
        password_hash=hashed_password
    )
    db.add(new_teacher)
    db.commit()
    db.refresh(new_teacher)
    return new_teacher

@router.post("/login", response_model=schemas.Token)
def login_teacher(form_data: OAuth2PasswordRequestForm = Depends(), db: Session = Depends(database.get_db)):
    teacher = db.query(models.Teacher).filter(models.Teacher.email == form_data.username).first()
    if not teacher or not auth.verify_password(form_data.password, teacher.password_hash):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Incorrect email or password",
            headers={"WWW-Authenticate": "Bearer"},
        )
    
    access_token_expires = timedelta(minutes=auth.ACCESS_TOKEN_EXPIRE_MINUTES)
    access_token = auth.create_access_token(
        data={"sub": teacher.email}, expires_delta=access_token_expires
    )
    return {"access_token": access_token, "token_type": "bearer"}
