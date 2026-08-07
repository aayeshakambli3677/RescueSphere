from fastapi import APIRouter

router = APIRouter(
    prefix="/robots",
    tags=["Robots"]
)


@router.get("/test")
def robots_test():
    return {
        "message": "Robots route working"
    }