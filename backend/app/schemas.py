from pydantic import BaseModel


class ComplaintCreate(BaseModel):
    complaint_source: str
    customer_name: str
    product_name: str
    strength: str
    batch_number: str
    affected_quantity: str
    manufacturing_date: str
    expiry_date: str
    complaint_category: str
    complaint_description: str
    severity: str
    suggested_action: str
    risk_assessment: str


class ComplaintResponse(ComplaintCreate):
    id: int

    class Config:
        from_attributes = True