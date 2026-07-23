# AI-Powered Pharmaceutical Complaint Management System

## Overview

The AI-Powered Pharmaceutical Complaint Management System is an intelligent Quality Management System (QMS) application designed to automate the processing of pharmaceutical customer complaints.

The system leverages Large Language Models (LLMs) to extract complaint details from multiple input sources, assess complaint severity, generate risk assessments, recommend corrective actions, and maintain a centralized complaint history.

This solution minimizes manual data entry, improves complaint handling efficiency, and supports GMP-compliant quality processes.

---

## Features

### Complaint Intake

* Upload customer complaint PDFs
* Manual complaint entry using AI Copilot
* Automatic complaint source identification
* Structured complaint extraction using AI

### AI Processing

* Customer information extraction
* Product information extraction
* Batch number extraction
* Complaint categorization
* Severity classification (Critical / Major / Minor)
* AI-generated CAPA recommendations
* AI-generated Quality Risk Assessment

### Complaint Management

* Auto-populated complaint form
* SQLite database storage
* Complaint history dashboard
* Chronological complaint records

---

## Technology Stack

### Frontend

* React.js
* Vite
* Tailwind CSS
* Axios

### Backend

* FastAPI
* Python
* SQLAlchemy
* SQLite

### AI

* Groq API
* Llama 3.3 70B Versatile

---

## Project Structure

```text
customer-complaint-system/
│
├── backend/
│   ├── app/
│   │   ├── ai/
│   │   ├── routes/
│   │   ├── database.py
│   │   ├── models.py
│   │   ├── schemas.py
│   │   ├── crud.py
│   │   └── main.py
│   └── .env
│
├── frontend/
│   ├── src/
│   ├── public/
│   ├── package.json
│   └── vite.config.js
│
└── README.md
```

---

## System Workflow

1. User uploads a complaint PDF or enters a complaint manually.
2. FastAPI receives the complaint.
3. The complaint text is sent to the Groq LLM.
4. AI extracts structured complaint information.
5. AI generates:

   * Severity
   * Suggested CAPA
   * Risk Assessment
6. Complaint data populates the complaint form.
7. User commits the complaint.
8. Complaint is stored in the SQLite database.
9. Complaint History displays all recorded complaints.

---

## Installation

### Clone Repository

```bash
git clone https://github.com/Shree123-22/customer-complaint-system.git
```

### Backend

```bash
cd backend

python -m venv venv

venv\Scripts\activate

pip install -r requirements.txt

uvicorn app.main:app --reload
```

### Frontend

```bash
cd frontend

npm install

npm run dev
```

---

## Environment Variables

Create a `.env` file inside the `backend` folder.

```env
GROQ_API_KEY=YOUR_GROQ_API_KEY
MODEL_NAME=llama-3.3-70b-versatile
```

---

## AI Output

The AI extracts the following fields:

* Complaint Source
* Customer Name
* Product Name
* Strength
* Batch Number
* Manufacturing Date
* Expiry Date
* Complaint Category
* Complaint Description
* Affected Quantity
* Severity
* Suggested Action
* Risk Assessment

---

## Database

SQLite stores complaint records with:

* Complaint Source
* Customer Details
* Product Details
* Complaint Information
* Severity
* Suggested Action
* Risk Assessment
* Timestamp

---

## Future Enhancements

* Email complaint ingestion
* WhatsApp complaint integration
* Customer portal integration
* OCR support for scanned PDFs
* Dashboard analytics
* Complaint trend visualization
* CAPA workflow management
* User authentication and role-based access
* PostgreSQL/MySQL integration
* Cloud deployment (AWS/Azure)

---

## Author

**Shreedevi**

AI-Powered Pharmaceutical Complaint Management System

Developed using React, FastAPI, Groq LLM, SQLAlchemy, and SQLite.
