from sqlalchemy import Column, Integer, String, Text, ForeignKey
from app.database.base import Base


class Report(Base):
    __tablename__ = "reports"

    id = Column(Integer, primary_key=True, index=True)

    disaster_id = Column(
        Integer,
        ForeignKey("disasters.id")
    )

    title = Column(String(200))

    description = Column(Text)

    created_by = Column(Integer)