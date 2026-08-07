from sqlalchemy.orm import Session
from app.models.disaster import Disaster
from app.schemas.disaster import DisasterCreate


def create_disaster(
    db: Session,
    disaster: DisasterCreate
):

    new_disaster = Disaster(
        title=disaster.title,
        disaster_type=disaster.disaster_type,
        description=disaster.description,
        location=disaster.location,
        severity=disaster.severity
    )

    db.add(new_disaster)
    db.commit()
    db.refresh(new_disaster)

    return new_disaster


def get_all_disasters(db: Session):

    return db.query(Disaster).all()


def get_disaster_by_id(
    db: Session,
    disaster_id: int
):

    return (
        db.query(Disaster)
        .filter(Disaster.id == disaster_id)
        .first()
    )