from sqlalchemy import Column, Integer, String, Float, DateTime, ForeignKey
from datetime import datetime

from app.database.base import Base


class Detection(Base):
    __tablename__ = "detections"

    id = Column(
        Integer,
        primary_key=True,
        index=True
    )

    robot_id = Column(
        Integer,
        ForeignKey("robots.id"),
        nullable=True
    )

    detection_type = Column(
        String(100),
        nullable=False
    )

    confidence = Column(
        Float,
        default=0.0
    )

    location = Column(
        String(255)
    )

    detected_at = Column(
        DateTime,
        default=datetime.utcnow
    )