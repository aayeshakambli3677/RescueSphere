from pydantic import BaseModel


class RobotHealthCreate(BaseModel):
    robot_id: int
    temperature: float
    motor_status: str
    camera_status: str
    gps_status: str
    network_status: str


class RobotHealthResponse(BaseModel):
    id: int
    robot_id: int
    temperature: float
    motor_status: str
    camera_status: str
    gps_status: str
    network_status: str

    class Config:
        from_attributes = True