from pydantic import BaseModel


class Train(BaseModel):
    train_id: str
    source: str
    destination: str
    required_rakes: int
