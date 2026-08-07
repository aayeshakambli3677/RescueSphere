from sqlalchemy.orm import Session

from app.models.rescue_team import RescueTeam
from app.schemas.rescue_team import RescueTeamCreate



def create_rescue_team(
    db: Session,
    team: RescueTeamCreate
):

    new_team = RescueTeam(
        team_name=team.team_name,
        leader_name=team.leader_name,
        contact_number=team.contact_number,
        location=team.location,
        is_available=team.is_available
    )


    db.add(new_team)
    db.commit()
    db.refresh(new_team)


    return new_team



def get_all_rescue_teams(db: Session):

    return db.query(RescueTeam).all()



def get_rescue_team_by_id(
    db: Session,
    team_id: int
):

    return (
        db.query(RescueTeam)
        .filter(RescueTeam.id == team_id)
        .first()
    )



def delete_rescue_team(
    db: Session,
    team_id: int
):

    team = (
        db.query(RescueTeam)
        .filter(RescueTeam.id == team_id)
        .first()
    )


    if not team:
        return None


    db.delete(team)
    db.commit()


    return team