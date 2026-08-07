from fastapi import APIRouter, Depends

from sqlalchemy.orm import Session

from app.database.database import get_db

from app.schemas.notification import NotificationCreate

from app.services.notification_service import (
    create_notification,
    get_all_notifications,
    get_notification_by_id,
    mark_as_read
)


router = APIRouter(
    prefix="/notifications",
    tags=["Notifications"]
)



@router.post("/")
def add_notification(
    notification: NotificationCreate,
    db: Session = Depends(get_db)
):

    return create_notification(
        db,
        notification
    )



@router.get("/")
def fetch_notifications(
    db: Session = Depends(get_db)
):

    return get_all_notifications(db)



@router.get("/{notification_id}")
def fetch_notification(
    notification_id:int,
    db:Session = Depends(get_db)
):

    return get_notification_by_id(
        db,
        notification_id
    )



@router.put("/{notification_id}/read")
def read_notification(
    notification_id:int,
    db:Session = Depends(get_db)
):

    return mark_as_read(
        db,
        notification_id
    )