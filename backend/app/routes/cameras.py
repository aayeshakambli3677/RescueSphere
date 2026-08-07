from fastapi import APIRouter, Depends

from sqlalchemy.orm import Session


from app.database.database import get_db

from app.schemas.camera import CameraCreate

from app.services.camera_service import (
    create_camera,
    get_all_cameras,
    get_camera_by_id,
    delete_camera
)


router = APIRouter(
    prefix="/cameras",
    tags=["Cameras"]
)



@router.post("/")
def add_camera(
    camera:CameraCreate,
    db:Session=Depends(get_db)
):

    return create_camera(
        db,
        camera
    )



@router.get("/")
def read_cameras(
    db:Session=Depends(get_db)
):

    return get_all_cameras(db)



@router.get("/{camera_id}")
def read_camera(
    camera_id:int,
    db:Session=Depends(get_db)
):

    return get_camera_by_id(
        db,
        camera_id
    )



@router.delete("/{camera_id}")
def remove_camera(
    camera_id:int,
    db:Session=Depends(get_db)
):

    return delete_camera(
        db,
        camera_id
    )