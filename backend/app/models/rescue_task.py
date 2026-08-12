from sqlalchemy import Column, Integer, String, DateTime, ForeignKey
from datetime import datetime

from app.database.base import Base


class RescueTask(Base):
    __tablename__ = "rescue_tasks"

    id = Column(
        Integer,
        primary_key=True,
        index=True
    )

    disaster_id = Column(
        Integer,
        ForeignKey("disasters.id"),
        nullable=True
    )

    robot_id = Column(
        Integer,
        ForeignKey("robots.id"),
        nullable=True
    )

    victim_id = Column(
        Integer,
        ForeignKey("victims.id"),
        nullable=True
    )

    task_type = Column(
        String(100),
        nullable=False
    )

    description = Column(
        String(255)
    )

    status = Column(
        String(50),
        default="pending"
    )

    created_at = Column(
        DateTime,
        default=datetime.utcnow
    )