from fastapi import APIRouter
from app.schemas.simulation_schema import SimulationRequest
from app.services.simulation_service import simulate_allocation

router = APIRouter(prefix="/simulation", tags=["Simulation"])


@router.post("/")
async def run_simulation(data: SimulationRequest):

    result = await simulate_allocation(
        data.train_id,
        data.available_rakes
    )

    return result
