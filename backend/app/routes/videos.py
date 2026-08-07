from fastapi import APIRouter, Depends

from sqlalchemy.orm import Session


from app.database.database import get_db

from app.schemas.video import VideoCreate

from app.services.video_service import (
    create_video,
    get_all_videos,
    get_video_by_id,
    delete_video
)



router = APIRouter(
    prefix="/videos",
    tags=["Videos"]
)



@router.post("/")
def add_video(
    video:VideoCreate,
    db:Session=Depends(get_db)
):

    return create_video(
        db,
        video
    )



@router.get("/")
def read_videos(
    db:Session=Depends(get_db)
):

    return get_all_videos(db)



@router.get("/{video_id}")
def read_video(
    video_id:int,
    db:Session=Depends(get_db)
):

    return get_video_by_id(
        db,
        video_id
    )



@router.delete("/{video_id}")
def remove_video(
    video_id:int,
    db:Session=Depends(get_db)
):

    return delete_video(
        db,
        video_id
    )