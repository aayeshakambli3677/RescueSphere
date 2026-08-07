from pydantic import BaseModel
from datetime import datetime


class CameraCreate(BaseModel):

    robot_id: int

    camera_type: str

    status: str

    resolution: str

    is_streaming: bool



class CameraResponse(BaseModel):

    id: int

    robot_id: int

    camera_type: str

    status: str

    resolution: str

    is_streaming: bool

    created_at: datetime


    class Config:
        from_attributes = True