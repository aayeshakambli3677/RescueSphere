from pydantic import BaseModel


class VictimCreate(BaseModel):
    disaster_id: int
    name: str
    age: int
    condition: str
    location: str


class VictimResponse(BaseModel):
    id: int
    disaster_id: int
    name: str
    age: int
    condition: str
    location: str
    status: str

    class Config:
        from_attributes = True