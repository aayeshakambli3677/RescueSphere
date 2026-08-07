from pydantic import BaseModel
from datetime import datetime


class ObstacleCreate(BaseModel):

    robot_id: int

    obstacle_type: str

    distance: float

    severity: str = "medium"

    location: str


class ObstacleResponse(BaseModel):

    id: int

    robot_id: int

    obstacle_type: str

    distance: float

    severity: str

    location: str

    detected_at: datetime


    class Config:
        from_attributes = True