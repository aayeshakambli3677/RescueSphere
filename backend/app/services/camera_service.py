from sqlalchemy.orm import Session

from app.models.camera import Camera
from app.schemas.camera import CameraCreate



def create_camera(
    db: Session,
    camera: CameraCreate
):

    new_camera = Camera(

        robot_id=camera.robot_id,

        camera_type=camera.camera_type,

        status=camera.status,

        resolution=camera.resolution,

        is_streaming=camera.is_streaming

    )


    db.add(new_camera)

    db.commit()

    db.refresh(new_camera)


    return new_camera



def get_all_cameras(db: Session):

    return db.query(Camera).all()



def get_camera_by_id(
    db: Session,
    camera_id:int
):

    return (
        db.query(Camera)
        .filter(Camera.id == camera_id)
        .first()
    )



def delete_camera(
    db:Session,
    camera_id:int
):

    camera = get_camera_by_id(
        db,
        camera_id
    )


    if camera:

        db.delete(camera)

        db.commit()


    return camera