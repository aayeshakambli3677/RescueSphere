from sqlalchemy import Column, Integer, String, DateTime, ForeignKey
from datetime import datetime

from app.database.base import Base


class Image(Base):
    __tablename__ = "images"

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

    image_name = Column(
        String(100)
    )

    image_url = Column(
        String(255)
    )

    image_type = Column(
        String(50),
        default="jpg"
    )

    captured_at = Column(
        DateTime,
        default=datetime.utcnow
    )