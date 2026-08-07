from sqlalchemy.orm import Session

from app.models.notification import Notification
from app.schemas.notification import NotificationCreate



def create_notification(
        db: Session,
        notification: NotificationCreate
):

    new_notification = Notification(

        title=notification.title,

        message=notification.message,

        notification_type=notification.notification_type
    )


    db.add(new_notification)

    db.commit()

    db.refresh(new_notification)

    return new_notification



def get_all_notifications(
        db: Session
):

    return db.query(Notification).all()



def get_notification_by_id(
        db: Session,
        notification_id:int
):

    return (
        db.query(Notification)
        .filter(Notification.id == notification_id)
        .first()
    )



def mark_as_read(
        db: Session,
        notification_id:int
):

    notification = (
        db.query(Notification)
        .filter(Notification.id == notification_id)
        .first()
    )


    if notification:

        notification.is_read = True

        db.commit()

        db.refresh(notification)


    return notification