from pydantic import BaseModel


class ReportCreate(BaseModel):
    disaster_id: int
    title: str
    description: str
    created_by: int


class ReportResponse(BaseModel):
    id: int
    disaster_id: int
    title: str
    description: str
    created_by: int

    class Config:
        from_attributes = True