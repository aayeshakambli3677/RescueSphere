from fastapi import APIRouter

router = APIRouter(
    prefix="/missions",
    tags=["Missions"]
)


@router.get("/test")
def missions_test():
    return {
        "message": "Missions route working"
    }