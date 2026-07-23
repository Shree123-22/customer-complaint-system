from sqlalchemy.orm import Session
from app import models, schemas


def create_complaint(db: Session, complaint: schemas.ComplaintCreate):

    db_complaint = models.Complaint(
        complaint_source=complaint.complaint_source,
        customer_name=complaint.customer_name,
        product_name=complaint.product_name,
        strength=complaint.strength,
        batch_number=complaint.batch_number,
        affected_quantity=complaint.affected_quantity,
        manufacturing_date=complaint.manufacturing_date,
        expiry_date=complaint.expiry_date,
        complaint_category=complaint.complaint_category,
        complaint_description=complaint.complaint_description,
        severity=complaint.severity,
        suggested_action=complaint.suggested_action,
        risk_assessment=complaint.risk_assessment
    )

    db.add(db_complaint)
    db.commit()
    db.refresh(db_complaint)

    return db_complaint
def get_complaints(db: Session):

    return (
        db.query(models.Complaint)
        .order_by(models.Complaint.id.desc())
        .all()
    )