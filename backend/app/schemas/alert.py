from pydantic import BaseModel
from datetime import datetime


class AlertCreate(BaseModel):

    alert_type: str
    message: str
    severity: str = "medium"



class AlertResponse(BaseModel):

    id: int
    alert_type: str
    message: str
    severity: str
    is_resolved: bool
    created_at: datetime


    class Config:
        from_attributes = True