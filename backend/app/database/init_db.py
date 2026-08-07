from app.database.base import Base
from app.database.database import engine

# IMPORT ALL MODELS

from app.models.user import User
from app.models.disaster import Disaster
from app.models.victim import Victim
from app.models.robot import Robot
from app.models.mission import Mission
from app.models.report import Report
from app.models.robot_health import RobotHealth


def init_db():
    Base.metadata.create_all(bind=engine)


if __name__ == "__main__":
    init_db()