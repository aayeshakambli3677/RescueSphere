from sqlalchemy.orm import Session

from app.models.video import Video
from app.schemas.video import VideoCreate



def create_video(
    db:Session,
    video:VideoCreate
):

    new_video = Video(

        robot_id=video.robot_id,

        video_name=video.video_name,

        video_url=video.video_url,

        stream_status=video.stream_status,

        is_recording=video.is_recording
    )


    db.add(new_video)

    db.commit()

    db.refresh(new_video)


    return new_video



def get_all_videos(db:Session):

    return db.query(Video).all()



def get_video_by_id(
    db:Session,
    video_id:int
):

    return (
        db.query(Video)
        .filter(Video.id==video_id)
        .first()
    )



def delete_video(
    db:Session,
    video_id:int
):

    video=get_video_by_id(
        db,
        video_id
    )


    if video:

        db.delete(video)

        db.commit()


    return video