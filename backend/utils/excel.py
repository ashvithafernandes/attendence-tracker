import pandas as pd
from typing import List, Dict
import io

def parse_student_excel(file_content: bytes) -> List[Dict]:
    df = pd.read_excel(io.BytesIO(file_content))
    # Expected columns: usn, roll_no, student_name, email, phone
    # Make column names lowercase and strip whitespace
    df.columns = df.columns.str.lower().str.strip()
    
    students = []
    for _, row in df.iterrows():
        students.append({
            "usn": str(row.get("usn", "")),
            "roll_no": str(row.get("roll_no", "")),
            "student_name": str(row.get("student_name", "")),
            "email": str(row.get("email", "")) if not pd.isna(row.get("email")) else None,
            "phone": str(row.get("phone", "")) if not pd.isna(row.get("phone")) else None,
        })
    return students
