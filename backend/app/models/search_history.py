from sqlalchemy import Column, Integer, String, DateTime
from datetime import datetime

from app.database.base import Base


class Search(Base):
    __tablename__ = "searches"

    id = Column(
        Integer,
        primary_key=True,
        index=True
    )

    user_id = Column(
        Integer,
        nullable=True
    )

    query = Column(
        String(255),
        nullable=False
    )

    search_type = Column(
        String(100),
        default="general"
    )

    created_at = Column(
        DateTime,
        default=datetime.utcnow
    )