from sqlalchemy import Column, Integer, String, Text, ForeignKey
from app.database.base import Base


class Victim(Base):
    __tablename__ = "victims"

    id = Column(Integer, primary_key=True, index=True)

    disaster_id = Column(
        Integer,
        ForeignKey("disasters.id")
    )

    name = Column(String(100))

    age = Column(Integer)

    condition = Column(String(100))

    location = Column(String(255))

    status = Column(
        String(50),
        default="missing"
    )