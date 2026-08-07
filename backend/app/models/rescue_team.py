from sqlalchemy import Column, Integer, String, Boolean
from app.database.base import Base


class RescueTeam(Base):

    __tablename__ = "rescue_teams"


    id = Column(
        Integer,
        primary_key=True,
        index=True
    )

    team_name = Column(
        String(100),
        nullable=False
    )

    leader_name = Column(
        String(100),
        nullable=False
    )

    contact_number = Column(
        String(20),
        nullable=False
    )

    location = Column(
        String(200)
    )

    is_available = Column(
        Boolean,
        default=True
    )