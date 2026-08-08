from pydantic import BaseModel
from datetime import datetime


class DisasterCreate(BaseModel):
    title: str
    disaster_type: str
    description: str
    location: str
    severity: str


class DisasterResponse(BaseModel):
    id: int
    title: str
    disaster_type: str
    description: str
    location: str
    severity: str
    created_at: datetime

    class Config:
        from_attributes = True

