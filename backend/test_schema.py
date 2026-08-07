from app.schemas.robot_health import RobotHealthCreate

data = RobotHealthCreate(
    robot_id=1,
    temperature=36.5,
    motor_status="working",
    camera_status="working",
    gps_status="working",
    network_status="connected"
)

print(data)