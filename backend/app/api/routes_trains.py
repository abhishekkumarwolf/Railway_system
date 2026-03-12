from fastapi import APIRouter
from app.database.connection import database
from app.schemas.train_schema import TrainCreate

router = APIRouter(prefix="/trains", tags=["Trains"])

collection = database["trains"]


@router.post("/")
async def create_train(train: TrainCreate):

    data = train.dict()

    await collection.insert_one(data)

    return data


@router.get("/")
async def list_trains():

    trains = []

    async for train in collection.find():

        train["_id"] = str(train["_id"])

        trains.append(train)

    return trains
