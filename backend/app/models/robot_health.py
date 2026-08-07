from sqlalchemy import (
    Column,
    Integer,
    Float,
    String,
    DateTime,
    ForeignKey
)

from datetime import datetime

from app.database.base import Base

# IMPORTANT
from app.models.robot import Robot


class RobotHealth(Base):
    __tablename__ = "robot_health"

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

    temperature = Column(
        Float,
        nullable=False
    )

    motor_status = Column(
        String(50),
        default="working"
    )

    camera_status = Column(
        String(50),
        default="working"
    )

    gps_status = Column(
        String(50),
        default="working"
    )

    network_status = Column(
        String(50),
        default="connected"
    )

    created_at = Column(
        DateTime,
        default=datetime.utcnow
    )