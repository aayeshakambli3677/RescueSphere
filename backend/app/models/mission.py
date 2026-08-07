from sqlalchemy import Column, Integer, String, ForeignKey
from app.database.base import Base


class Mission(Base):
    __tablename__ = "missions"

    id = Column(Integer, primary_key=True, index=True)

    disaster_id = Column(
        Integer,
        ForeignKey("disasters.id")
    )

    robot_id = Column(
        Integer,
        ForeignKey("robots.id")
    )

    mission_type = Column(String(100))

    status = Column(
        String(50),
        default="pending"
    )