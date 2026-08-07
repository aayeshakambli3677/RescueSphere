from pydantic import BaseModel
from datetime import datetime



class VideoCreate(BaseModel):

    robot_id:int

    video_name:str

    video_url:str

    stream_status:str

    is_recording:bool



class VideoResponse(BaseModel):

    id:int

    robot_id:int

    video_name:str

    video_url:str

    stream_status:str

    is_recording:bool

    created_at:datetime


    class Config:
        from_attributes=True