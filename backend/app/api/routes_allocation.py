from fastapi import APIRouter
from app.services.allocation_service import allocate_rakes

router = APIRouter(prefix="/allocation", tags=["Allocation"])


@router.post("/{train_id}")
async def allocate(train_id: str):

    result = await allocate_rakes(train_id)

    return result
