from sqlalchemy import Column, Integer, String, Text, DateTime
from app.database.base import Base
from datetime import datetime


class Disaster(Base):
    __tablename__ = "disasters"

    id = Column(Integer, primary_key=True, index=True)

    title = Column(String(200), nullable=False)

    disaster_type = Column(String(100), nullable=False)

    description = Column(Text)

    location = Column(String(255), nullable=False)

    severity = Column(String(50), default="medium")

    created_at = Column(
        DateTime,
        default=datetime.utcnow
    )