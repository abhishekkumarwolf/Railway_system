from fastapi import APIRouter
from app.integrations.ai_connector import run_ai_optimizer

router = APIRouter(prefix="/ai", tags=["AI"])


@router.post("/optimize")
async def optimize(data: dict):

    return await run_ai_optimizer(data)
