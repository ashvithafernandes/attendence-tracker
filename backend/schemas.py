from pydantic import BaseModel, EmailStr
from typing import Optional, List
from datetime import date, datetime

class TeacherCreate(BaseModel):
    name: str
    email: EmailStr
    password: str

class TeacherResponse(BaseModel):
    id: int
    name: str
    email: EmailStr
    created_at: datetime

    class Config:
        from_attributes = True

class Token(BaseModel):
    access_token: str
    token_type: str

class TokenData(BaseModel):
    email: Optional[str] = None

class ClassCreate(BaseModel):
    class_name: str
    section: str
    semester: str
    subject: str
    academic_year: str

class ClassResponse(ClassCreate):
    id: int
    teacher_id: int
    created_at: datetime

    class Config:
        from_attributes = True

class StudentCreate(BaseModel):
    usn: str
    roll_no: str
    student_name: str
    email: Optional[str] = None
    phone: Optional[str] = None

class StudentResponse(StudentCreate):
    id: int
    class_id: int
    created_at: datetime

    class Config:
        from_attributes = True

class AttendanceCreate(BaseModel):
    student_id: int
    attendance_date: date
    status: str
    remarks: Optional[str] = None

class AttendanceResponse(AttendanceCreate):
    id: int
    class_id: int
    created_at: datetime

    class Config:
        from_attributes = True
