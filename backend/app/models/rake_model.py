from pydantic import BaseModel


class Rake(BaseModel):
    rake_id: str
    type: str
    capacity: int
    status: str
