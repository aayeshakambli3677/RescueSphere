from sqlalchemy import Column, Integer, String, Float, DateTime
from datetime import datetime

from app.database.base import Base


class Analytics(Base):
    __tablename__ = "analytics"

    id = Column(Integer, primary_key=True, index=True)

    disaster_id = Column(Integer)

    total_victims = Column(
        Integer,
        default=0
    )

    rescued_victims = Column(
        Integer,
        default=0
    )

    active_robots = Column(
        Integer,
        default=0
    )

    success_rate = Column(
        Float,
        default=0.0
    )

    created_at = Column(
        DateTime,
        default=datetime.utcnow
    )