from sqlalchemy import (
    Column,
    Integer,
    String,
    Boolean,
    DateTime
)

from datetime import datetime

from app.database.base import Base


class Video(Base):

    __tablename__ = "videos"


    id = Column(
        Integer,
        primary_key=True,
        index=True
    )


    robot_id = Column(
        Integer,
        nullable=False
    )


    video_name = Column(
        String(100)
    )


    video_url = Column(
        String(255)
    )


    stream_status = Column(
        String(50),
        default="offline"
    )


    is_recording = Column(
        Boolean,
        default=False
    )


    created_at = Column(
        DateTime,
        default=datetime.utcnow
    )