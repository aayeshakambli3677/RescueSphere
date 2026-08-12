from sqlalchemy.orm import Session

from app.models.victim import Victim
from app.schemas.victim import VictimCreate


def create_victim(
    db: Session,
    victim: VictimCreate
):
    new_victim = Victim(
        disaster_id=victim.disaster_id,
        name=victim.name,
        age=victim.age,
        condition=victim.condition,
        location=victim.location
    )

    db.add(new_victim)
    db.commit()
    db.refresh(new_victim)

    return new_victim


def get_all_victims(db: Session):
    return db.query(Victim).all()


def get_victim_by_id(
    db: Session,
    victim_id: int
):
    return (
        db.query(Victim)
        .filter(Victim.id == victim_id)
        .first()
    )


def delete_victim(
    db: Session,
    victim_id: int
):
    victim = (
        db.query(Victim)
        .filter(Victim.id == victim_id)
        .first()
    )

    if not victim:
        return None

    db.delete(victim)
    db.commit()

    return victim