from pydantic import BaseModel


class RobotCreate(BaseModel):
    name: str
    robot_type: str
    battery_level: int


class RobotResponse(BaseModel):
    id: int
    name: str
    robot_type: str
    status: str
    battery_level: int
    is_active: bool

    class Config:
        from_attributes = True