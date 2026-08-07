from fastapi import APIRouter

router = APIRouter(
    prefix="/disasters",
    tags=["Disasters"]
)


@router.get("/test")
def disasters_test():
    return {
        "message": "Disasters route working"
    }