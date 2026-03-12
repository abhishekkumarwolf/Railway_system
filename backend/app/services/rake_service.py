from app.database.connection import database

collection = database["rakes"]


async def create_rake(data):
    rake = data.dict()
    rake["status"] = "available"

    await collection.insert_one(rake)

    return rake


async def get_all_rakes():
    rakes = []

    async for rake in collection.find():
        rake["_id"] = str(rake["_id"])
        rakes.append(rake)

    return rakes


async def update_rake_status(rake_id, status):

    await collection.update_one(
        {"rake_id": rake_id},
        {"$set": {"status": status}}
    )

    return {"message": "status updated"}
