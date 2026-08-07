from sqlalchemy import Column, Integer, String, Boolean, DateTime
from datetime import datetime

from app.database.base import Base


class Camera(Base):

    __tablename__ = "cameras"


    id = Column(
        Integer,
        primary_key=True,
        index=True
    )


    robot_id = Column(
        Integer,
        nullable=False
    )


    camera_type = Column(
        String(100),
        default="HD Camera"
    )


    status = Column(
        String(50),
        default="active"
    )


    resolution = Column(
        String(50),
        default="1080p"
    )


    is_streaming = Column(
        Boolean,
        default=False
    )


    created_at = Column(
        DateTime,
        default=datetime.utcnow
    )