from sqlalchemy import Column, Integer, String, ForeignKey
from app.database.base import Base


class Mission(Base):
    __tablename__ = "missions"

    id = Column(Integer, primary_key=True, index=True)

    disaster_id = Column(
        Integer,
        ForeignKey("disasters.id"),
        nullable=True
    )

    robot_id = Column(
        Integer,
        ForeignKey("robots.id"),
        nullable=True
    )

    mission_type = Column(
        String(100),
        nullable=False
    )

    location = Column(
        String(255),
        nullable=True
    )

    team = Column(
        String(100),
        nullable=True
    )

    priority = Column(
        String(50),
        default="Medium"
    )

    status = Column(
        String(50),
        default="Pending"
    )

    progress = Column(
        Integer,
        default=0
    )

    victims = Column(
        Integer,
        default=0
    )

    start_time = Column(
        String(20),
        nullable=True
    )