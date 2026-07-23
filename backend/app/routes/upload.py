from fastapi import APIRouter, UploadFile, File
import fitz
from app.ai.groq_service import extract_complaint

router = APIRouter()

@router.post("/upload")
async def upload_pdf(file: UploadFile = File(...)):
    pdf_bytes = await file.read()

    doc = fitz.open(stream=pdf_bytes, filetype="pdf")

    text = ""

    for page in doc:
        text += page.get_text()

    print("========== PDF ==========")
    print(text)

    return extract_complaint(text)