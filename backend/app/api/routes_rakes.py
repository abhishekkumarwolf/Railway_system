from fastapi import APIRouter
from app.schemas.rake_schema import RakeCreate, RakeUpdate
from app.services.rake_service import create_rake, get_all_rakes, update_rake_status

router = APIRouter(prefix="/rakes", tags=["Rakes"])


@router.post("/")
async def add_rake(rake: RakeCreate):

    return await create_rake(rake)


@router.get("/")
async def list_rakes():

    return await get_all_rakes()


@router.put("/{rake_id}")
async def update_status(rake_id: str, data: RakeUpdate):

    return await update_rake_status(rake_id, data.status)
