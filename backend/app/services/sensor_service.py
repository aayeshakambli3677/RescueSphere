from sqlalchemy.orm import Session

from app.models.sensor import Sensor
from app.schemas.sensor import SensorCreate


def create_sensor(
    db: Session,
    sensor: SensorCreate
):
    new_sensor = Sensor(
        sensor_name=sensor.sensor_name,
        sensor_type=sensor.sensor_type,
        sensor_value=sensor.sensor_value,
        unit=sensor.unit,
        status=sensor.status
    )

    db.add(new_sensor)
    db.commit()
    db.refresh(new_sensor)

    return new_sensor


def get_all_sensors(
    db: Session
):
    return db.query(Sensor).all()