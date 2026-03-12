from pydantic import BaseModel


class RakeCreate(BaseModel):
    rake_id: str
    type: str
    capacity: int


class RakeUpdate(BaseModel):
    status: str
