from sqlalchemy.orm import Session

from app.models.alert import Alert
from app.schemas.alert import AlertCreate



def create_alert(
        db: Session,
        alert: AlertCreate
):

    new_alert = Alert(

        alert_type=alert.alert_type,
        message=alert.message,
        severity=alert.severity
    )


    db.add(new_alert)

    db.commit()

    db.refresh(new_alert)

    return new_alert



def get_all_alerts(db: Session):

    return db.query(Alert).all()



def get_alert_by_id(
        db: Session,
        alert_id:int
):

    return (
        db.query(Alert)
        .filter(Alert.id == alert_id)
        .first()
    )



def resolve_alert(
        db: Session,
        alert_id:int
):

    alert = (
        db.query(Alert)
        .filter(Alert.id == alert_id)
        .first()
    )


    if alert:

        alert.is_resolved = True

        db.commit()

        db.refresh(alert)


    return alert