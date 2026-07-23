from fastapi import APIRouter
from pydantic import BaseModel
from app.ai.groq_service import extract_complaint

router = APIRouter()


class ChatRequest(BaseModel):
    message: str


@router.post("/chat")
async def chat(request: ChatRequest):

    result = extract_complaint(request.message)

    return result