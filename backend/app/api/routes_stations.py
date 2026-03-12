from fastapi import APIRouter
from app.database.connection import database
from app.models.station_model import Station
from app.services.network_service import network

router = APIRouter(prefix="/stations", tags=["Stations"])

collection = database["stations"]


@router.post("/")
async def create_station(station: Station):

    data = station.dict()

    await collection.insert_one(data)

    return data


@router.get("/")
async def list_stations():

    stations = []

    async for s in collection.find():
        s["_id"] = str(s["_id"])
        stations.append(s)

    return stations


@router.get("/route/{source}/{destination}")
async def find_route(source: str, destination: str):

    route = network.get_route(source, destination)

    return {
        "source": source,
        "destination": destination,
        "route": route
    }
