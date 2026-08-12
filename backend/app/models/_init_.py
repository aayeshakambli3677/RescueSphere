from app.database.base import Base
from app.database.database import engine

# IMPORT ALL MODELS

from app.models.user import User
from app.models.alert import Alert
from app.models.analytics import Analytics
from app.models.camera import Camera
from app.models.detection import Detection
from app.models.disaster import Disaster
from app.models.image import Image
from app.models.mission import Mission
from app.models.notification import Notification
from app.models.obstacle import Obstacle
from app.models.report import Report
from app.models.rescue_task import RescueTask
from app.models.rescue_team import RescueTeam
from app.models.robot_health import RobotHealth
from app.models.robot import Robot
from app.models.search import Search
from app.models.search_history import SearchHistory
from app.models.sensor import Sensor
from app.models.victim import Victim
from app.models.video import Video


def init_db():
    Base.metadata.create_all(bind=engine)


if __name__ == "__main__":
    init_db()