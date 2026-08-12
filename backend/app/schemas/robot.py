from pydantic import BaseModel


class RobotCreate(BaseModel):
    name: str
    robot_type: str
    battery_level: int


class RobotResponse(RobotCreate):
    id: int
    status: str
    is_active: bool

    class Config:
        from_attributes = True