from app.database.base import Base
from app.database.database import engine

# Import all models
from app.models.user import User
from app.models.disaster import Disaster
from app.models.victim import Victim
from app.models.robot import Robot
from app.models.mission import Mission
from app.models.report import Report


def init_db():
    Base.metadata.create_all(bind=engine)


if __name__ == "__main__":
    init_db()