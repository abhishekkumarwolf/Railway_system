from pydantic import BaseModel


class TrainCreate(BaseModel):
    train_id: str
    source: str
    destination: str
    required_rakes: int
