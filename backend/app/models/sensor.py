from sqlalchemy import (
    Column,
    Integer,
    String,
    Float,
    DateTime
)
from datetime import datetime

from app.database.base import Base


class Sensor(Base):
    __tablename__ = "sensors"

    id = Column(
        Integer,
        primary_key=True,
        index=True
    )

    sensor_name = Column(
        String(100),
        nullable=False
    )

    sensor_type = Column(
        String(100),
        nullable=False
    )

    sensor_value = Column(
        Float,
        nullable=False
    )

    unit = Column(
        String(50)
    )

    status = Column(
        String(50),
        default="active"
    )

    created_at = Column(
        DateTime,
        default=datetime.utcnow
    )