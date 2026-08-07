from sqlalchemy import Column, Integer, String, Float, DateTime, ForeignKey
from datetime import datetime

from app.database.base import Base


class Obstacle(Base):

    __tablename__ = "obstacles"

    id = Column(
        Integer,
        primary_key=True,
        index=True
    )

    robot_id = Column(
        Integer,
        ForeignKey("robots.id"),
        nullable=False
    )

    obstacle_type = Column(
        String(100),
        nullable=False
    )

    distance = Column(
        Float,
        nullable=False
    )

    severity = Column(
        String(50),
        default="medium"
    )

    location = Column(
        String(200)
    )

    detected_at = Column(
        DateTime,
        default=datetime.utcnow
    )