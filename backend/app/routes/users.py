from fastapi import APIRouter

router = APIRouter(
    prefix="/users",
    tags=["Users"]
)


@router.get("/test")
def users_test():
    return {
        "message": "Users route working"
    }