from pydantic import BaseModel
from typing import Optional


class MissionCreate(BaseModel):
    disaster_id: Optional[int] = None
    robot_id: Optional[int] = None
    mission_type: str

    location: Optional[str] = None
    team: Optional[str] = None
    priority: Optional[str] = "Medium"
    status: Optional[str] = "Pending"
    progress: Optional[int] = 0
    victims: Optional[int] = 0
    start_time: Optional[str] = None


class MissionResponse(BaseModel):
    id: int
    disaster_id: Optional[int] = None
    robot_id: Optional[int] = None
    mission_type: str

    location: Optional[str] = None
    team: Optional[str] = None
    priority: Optional[str] = None
    status: Optional[str] = None
    progress: Optional[int] = None
    victims: Optional[int] = None
    start_time: Optional[str] = None

    class Config:
        from_attributes = True