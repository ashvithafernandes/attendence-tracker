from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from routers import auth, classes, students, attendance

app = FastAPI(
    title="Attendance Tracker API",
    description="Backend API for the Attendance Tracker app powered by Neon PostgreSQL",
    version="1.0.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "https://attendence-tracker-khaki.vercel.app"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auth.router)
app.include_router(classes.router)
app.include_router(students.router)
app.include_router(attendance.router)

@app.get("/", tags=["Health"])
def root():
    return {"message": "Attendance Tracker API is running 🚀"}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)
