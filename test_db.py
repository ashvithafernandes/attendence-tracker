import os
from sqlalchemy import create_engine, inspect
from dotenv import load_dotenv

load_dotenv("backend/.env")
DATABASE_URL = os.getenv("DATABASE_URL")

engine = create_engine(DATABASE_URL)
try:
    inspector = inspect(engine)
    tables = inspector.get_table_names()
    print("Successfully connected to the database!")
    print(f"Tables in the database: {tables}")
    if "teachers" in tables:
        print("The 'teachers' table exists.")
    else:
        print("ERROR: The 'teachers' table DOES NOT exist.")
except Exception as e:
    print(f"Database connection error: {e}")
