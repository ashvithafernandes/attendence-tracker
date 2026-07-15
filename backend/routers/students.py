from fastapi import APIRouter, Depends, HTTPException, status, UploadFile, File
from sqlalchemy.orm import Session
from typing import List
import database
import models
import schemas
import auth
from utils.excel import parse_student_excel

router = APIRouter(prefix="/api/students", tags=["Students"])

@router.post("/class/{class_id}/upload", response_model=List[schemas.StudentResponse])
async def upload_students(
    class_id: int,
    file: UploadFile = File(...),
    db: Session = Depends(database.get_db),
    current_user: models.Teacher = Depends(auth.get_current_user)
):
    # Verify class belongs to teacher
    db_class = db.query(models.Class).filter(models.Class.id == class_id, models.Class.teacher_id == current_user.id).first()
    if not db_class:
        raise HTTPException(status_code=404, detail="Class not found or unauthorized")

    if not file.filename.endswith(('.xlsx', '.xls')):
        raise HTTPException(status_code=400, detail="Invalid file format. Please upload an Excel file.")

    content = await file.read()
    try:
        student_data = parse_student_excel(content)
    except Exception as e:
        raise HTTPException(status_code=400, detail=f"Error parsing excel file: {str(e)}")

    students_created = []
    for s_data in student_data:
        # Check if student with usn already exists in class to avoid duplicates
        existing = db.query(models.Student).filter(
            models.Student.class_id == class_id, 
            models.Student.usn == s_data["usn"]
        ).first()
        if existing:
            continue
            
        new_student = models.Student(**s_data, class_id=class_id)
        db.add(new_student)
        students_created.append(new_student)
    
    db.commit()
    
    # Refresh objects to return
    for student in students_created:
        db.refresh(student)

    return students_created

@router.get("/class/{class_id}", response_model=List[schemas.StudentResponse])
def get_students(
    class_id: int,
    db: Session = Depends(database.get_db),
    current_user: models.Teacher = Depends(auth.get_current_user)
):
    # Verify class belongs to teacher
    db_class = db.query(models.Class).filter(models.Class.id == class_id, models.Class.teacher_id == current_user.id).first()
    if not db_class:
        raise HTTPException(status_code=404, detail="Class not found or unauthorized")
    
    return db.query(models.Student).filter(models.Student.class_id == class_id).all()

@router.delete("/{student_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_student(
    student_id: int,
    db: Session = Depends(database.get_db),
    current_user: models.Teacher = Depends(auth.get_current_user)
):
    student = db.query(models.Student).filter(models.Student.id == student_id).first()
    if not student:
        raise HTTPException(status_code=404, detail="Student not found")
        
    db_class = db.query(models.Class).filter(models.Class.id == student.class_id, models.Class.teacher_id == current_user.id).first()
    if not db_class:
        raise HTTPException(status_code=403, detail="Unauthorized")
        
    db.delete(student)
    db.commit()
    return None
