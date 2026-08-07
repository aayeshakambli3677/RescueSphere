from fastapi import APIRouter

router = APIRouter(
    prefix="/victims",
    tags=["Victims"]
)


@router.get("/test")
def victims_test():
    return {
        "message": "Victims route working"
    }