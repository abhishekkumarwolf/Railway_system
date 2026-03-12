from pydantic import BaseModel


class SimulationRequest(BaseModel):
    train_id: str
    available_rakes: int


class SimulationResponse(BaseModel):
    allocation_possible: bool
    message: str
