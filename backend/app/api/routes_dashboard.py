from fastapi import APIRouter
from app.database.connection import database

router = APIRouter(prefix="/dashboard", tags=["Dashboard"])

rakes = database["rakes"]
trains = database["trains"]


@router.get("/stats")
async def system_stats():

    total_rakes = await rakes.count_documents({})
    available_rakes = await rakes.count_documents({"status": "available"})
    allocated_rakes = await rakes.count_documents({"status": "allocated"})

    total_trains = await trains.count_documents({})

    return {
        "total_rakes": total_rakes,
        "available_rakes": available_rakes,
        "allocated_rakes": allocated_rakes,
        "total_trains": total_trains
    }
