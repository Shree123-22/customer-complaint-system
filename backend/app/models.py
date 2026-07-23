from sqlalchemy import Column, Integer, String, Text, DateTime
from datetime import datetime

from app.database import Base


class Complaint(Base):
    __tablename__ = "complaints"

    id = Column(Integer, primary_key=True, index=True)

    complaint_source = Column(String)

    customer_name = Column(String)
    product_name = Column(String)
    strength = Column(String)
    batch_number = Column(String)
    affected_quantity = Column(String)

    manufacturing_date = Column(String)
    expiry_date = Column(String)

    complaint_category = Column(String)
    complaint_description = Column(Text)

    severity = Column(String)
    suggested_action = Column(Text)
    risk_assessment = Column(Text)

    created_at = Column(DateTime, default=datetime.utcnow)