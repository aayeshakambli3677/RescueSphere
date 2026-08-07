from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.database.database import get_db

from app.schemas.rescue_team import (
    RescueTeamCreate,
    RescueTeamResponse
)

from app.services.rescue_service import (
    create_rescue_team,
    get_all_rescue_teams,
    get_rescue_team_by_id,
    delete_rescue_team
)



router = APIRouter(
    prefix="/rescue-teams",
    tags=["Rescue Teams"]
)



@router.post(
    "/",
    response_model=RescueTeamResponse
)
def create_team(
    team: RescueTeamCreate,
    db: Session = Depends(get_db)
):

    return create_rescue_team(
        db,
        team
    )



@router.get(
    "/",
    response_model=list[RescueTeamResponse]
)
def get_teams(
    db: Session = Depends(get_db)
):

    return get_all_rescue_teams(db)



@router.get(
    "/{team_id}",
    response_model=RescueTeamResponse
)
def get_team(
    team_id:int,
    db:Session = Depends(get_db)
):

    team = get_rescue_team_by_id(
        db,
        team_id
    )


    if not team:
        raise HTTPException(
            status_code=404,
            detail="Team not found"
        )


    return team



@router.delete(
    "/{team_id}"
)
def delete_team(
    team_id:int,
    db:Session = Depends(get_db)
):

    team = delete_rescue_team(
        db,
        team_id
    )


    if not team:
        raise HTTPException(
            status_code=404,
            detail="Team not found"
        )


    return {
        "message":"Rescue team deleted successfully"
    }