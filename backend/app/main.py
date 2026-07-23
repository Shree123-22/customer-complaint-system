from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.routes.upload import router as upload_router
from app.routes.chat import router as chat_router
from app.routes.save import router as save_router
from app.routes.history import router as history_router

from app.database import Base, engine
import app.models

app = FastAPI(title="AIVOA Complaint Management API")
Base.metadata.create_all(bind=engine)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(upload_router)
app.include_router(chat_router)
app.include_router(save_router)
app.include_router(history_router)

@app.get("/")
def home():
    return {
        "message": "AIVOA Complaint Management Backend is Running!"
    }