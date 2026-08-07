from pydantic import BaseModel


class MissionCreate(BaseModel):
    disaster_id: int
    robot_id: int
    mission_type: str


class MissionResponse(BaseModel):
    id: int
    disaster_id: int
    robot_id: int
    mission_type: str
    status: str

    class Config:
        from_attributes = True