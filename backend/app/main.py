from fastapi import FastAPI

from app.routes import auth
from app.routes import users
from app.routes import dashboard
from app.routes import disasters
from app.routes import victims
from app.routes import robots
from app.routes import missions
from app.routes import reports
from app.routes import robot_health
from app.routes import sensors
from app.routes import rescue_teams
from app.routes import obstacle
from app.routes import alerts
from app.routes import notifications
from app.routes import cameras
from app.routes import videos


app = FastAPI(
    title="RescueSphere AI Framework",
    description="AI-powered disaster rescue management system",
    version="1.0"
)


# ==============================
# Register Routes
# ==============================

app.include_router(auth.router)
app.include_router(users.router)
app.include_router(dashboard.router)
app.include_router(disasters.router)
app.include_router(victims.router)
app.include_router(robots.router)
app.include_router(missions.router)
app.include_router(reports.router)
app.include_router(robot_health.router)
app.include_router(sensors.router)
app.include_router(rescue_teams.router)
app.include_router(obstacle.router)
app.include_router(alerts.router)
app.include_router(notifications.router)
app.include_router(cameras.router)
app.include_router(videos.router)


# ==============================
# Home
# ==============================

@app.get("/")
def home():
    return {
        "message": "RescueSphere AI Framework Backend Running"
    }

