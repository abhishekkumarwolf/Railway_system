from app.database.connection import database


async def init_database():

    collections = await database.list_collection_names()

    if "rakes" not in collections:
        await database.create_collection("rakes")

    if "trains" not in collections:
        await database.create_collection("trains")

    if "stations" not in collections:
        await database.create_collection("stations")
