from fastapi import FastAPI

from app.routes import auth
from app.routes import users
from app.routes import dashboard
from app.routes import disasters
from app.routes import victims
from app.routes import robots
from app.routes import missions
from app.routes import reports


app = FastAPI(
    title="RescueSphere AI Framework",
    description="AI-powered disaster rescue management system",
    version="1.0"
)


# Register Routes
app.include_router(auth.router)
app.include_router(users.router)
app.include_router(dashboard.router)
app.include_router(disasters.router)
app.include_router(victims.router)
app.include_router(robots.router)
app.include_router(missions.router)
app.include_router(reports.router)


@app.get("/")
def home():
    return {
        "message": "RescueSphere AI Framework Backend Running"
    }