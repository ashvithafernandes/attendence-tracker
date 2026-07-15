from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from sqlalchemy import func
from typing import List
from datetime import date
import database
import models
import schemas
import auth

router = APIRouter(prefix="/api/attendance", tags=["Attendance"])

@router.post("/", response_model=List[schemas.AttendanceResponse])
def mark_attendance(
    class_id: int,
    attendance_date: date,
    records: List[schemas.AttendanceCreate],
    db: Session = Depends(database.get_db),
    current_user: models.Teacher = Depends(auth.get_current_user)
):
    # Verify class belongs to teacher
    db_class = db.query(models.Class).filter(models.Class.id == class_id, models.Class.teacher_id == current_user.id).first()
    if not db_class:
        raise HTTPException(status_code=404, detail="Class not found or unauthorized")
        
    # Check if attendance already exists for this date
    existing = db.query(models.Attendance).filter(
        models.Attendance.class_id == class_id,
        models.Attendance.attendance_date == attendance_date
    ).first()
    if existing:
        raise HTTPException(status_code=400, detail="Attendance for this date already exists. Use update instead.")

    created_records = []
    for record in records:
        # Verify student belongs to class
        student = db.query(models.Student).filter(models.Student.id == record.student_id, models.Student.class_id == class_id).first()
        if not student:
            continue
            
        new_record = models.Attendance(
            student_id=record.student_id,
            class_id=class_id,
            attendance_date=attendance_date,
            status=record.status,
            remarks=record.remarks
        )
        db.add(new_record)
        created_records.append(new_record)
        
    db.commit()
    for r in created_records:
        db.refresh(r)
    return created_records

@router.put("/", response_model=List[schemas.AttendanceResponse])
def update_attendance(
    class_id: int,
    attendance_date: date,
    records: List[schemas.AttendanceCreate],
    db: Session = Depends(database.get_db),
    current_user: models.Teacher = Depends(auth.get_current_user)
):
    db_class = db.query(models.Class).filter(models.Class.id == class_id, models.Class.teacher_id == current_user.id).first()
    if not db_class:
        raise HTTPException(status_code=404, detail="Class not found or unauthorized")
        
    updated_records = []
    for record in records:
        existing_record = db.query(models.Attendance).filter(
            models.Attendance.class_id == class_id,
            models.Attendance.student_id == record.student_id,
            models.Attendance.attendance_date == attendance_date
        ).first()
        
        if existing_record:
            existing_record.status = record.status
            existing_record.remarks = record.remarks
            updated_records.append(existing_record)
        else:
            # Create if not exists
            new_record = models.Attendance(
                student_id=record.student_id,
                class_id=class_id,
                attendance_date=attendance_date,
                status=record.status,
                remarks=record.remarks
            )
            db.add(new_record)
            updated_records.append(new_record)
            
    db.commit()
    for r in updated_records:
        db.refresh(r)
    return updated_records

@router.get("/date/{attendance_date}", response_model=List[schemas.AttendanceResponse])
def get_attendance_by_date(
    class_id: int,
    attendance_date: date,
    db: Session = Depends(database.get_db),
    current_user: models.Teacher = Depends(auth.get_current_user)
):
    db_class = db.query(models.Class).filter(models.Class.id == class_id, models.Class.teacher_id == current_user.id).first()
    if not db_class:
        raise HTTPException(status_code=404, detail="Class not found or unauthorized")
        
    return db.query(models.Attendance).filter(
        models.Attendance.class_id == class_id,
        models.Attendance.attendance_date == attendance_date
    ).all()

@router.get("/student/{student_id}", response_model=List[schemas.AttendanceResponse])
def get_student_attendance_history(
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
        
    return db.query(models.Attendance).filter(models.Attendance.student_id == student_id).order_by(models.Attendance.attendance_date.desc()).all()

@router.get("/class/{class_id}/percentage")
def get_attendance_percentage(
    class_id: int,
    db: Session = Depends(database.get_db),
    current_user: models.Teacher = Depends(auth.get_current_user)
):
    db_class = db.query(models.Class).filter(models.Class.id == class_id, models.Class.teacher_id == current_user.id).first()
    if not db_class:
        raise HTTPException(status_code=404, detail="Class not found or unauthorized")
        
    # Get total days
    total_days = db.query(func.count(func.distinct(models.Attendance.attendance_date))).filter(
        models.Attendance.class_id == class_id
    ).scalar()
    
    if total_days == 0:
        return []
        
    students = db.query(models.Student).filter(models.Student.class_id == class_id).all()
    
    results = []
    for student in students:
        present_days = db.query(func.count(models.Attendance.id)).filter(
            models.Attendance.student_id == student.id,
            models.Attendance.status == "Present"
        ).scalar()
        
        percentage = (present_days / total_days) * 100 if total_days > 0 else 0
        results.append({
            "student_id": student.id,
            "usn": student.usn,
            "student_name": student.student_name,
            "present_days": present_days,
            "total_days": total_days,
            "percentage": round(percentage, 2)
        })
        
    return results

@router.get("/class/{class_id}/filter")
def filter_attendance_below_percentage(
    class_id: int,
    threshold: float,
    db: Session = Depends(database.get_db),
    current_user: models.Teacher = Depends(auth.get_current_user)
):
    all_percentages = get_attendance_percentage(class_id, db, current_user)
    if not all_percentages:
        return []
        
    return [student for student in all_percentages if student["percentage"] < threshold]
