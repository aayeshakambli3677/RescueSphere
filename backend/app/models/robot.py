from sqlalchemy import Column, Integer, String, Boolean
from app.database.base import Base


class Robot(Base):
    __tablename__ = "robots"

    id = Column(Integer, primary_key=True, index=True)

    name = Column(String(100), nullable=False)

    robot_type = Column(String(100))

    status = Column(
        String(50),
        default="available"
    )

    battery_level = Column(Integer)

    is_active = Column(
        Boolean,
        default=True
    )