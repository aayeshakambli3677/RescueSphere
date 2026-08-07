from pydantic import BaseModel


class RescueTeamBase(BaseModel):

    team_name: str
    leader_name: str
    contact_number: str
    location: str | None = None
    is_available: bool = True



class RescueTeamCreate(RescueTeamBase):
    pass



class RescueTeamResponse(RescueTeamBase):

    id: int


    class Config:
        from_attributes = True