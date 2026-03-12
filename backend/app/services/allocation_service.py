from app.database.connection import database

rake_collection = database["rakes"]
train_collection = database["trains"]


async def allocate_rakes(train_id):

    train = await train_collection.find_one({"train_id": train_id})

    if not train:
        return {"error": "Train not found"}

    required = train["required_rakes"]

    available_rakes = []

    async for rake in rake_collection.find({"status": "available"}):
        available_rakes.append(rake)

    if len(available_rakes) < required:

        return {
            "allocated": False,
            "message": "Not enough rakes available"
        }

    allocated = available_rakes[:required]

    for rake in allocated:

        await rake_collection.update_one(
            {"rake_id": rake["rake_id"]},
            {"$set": {"status": "allocated"}}
        )

    return {
        "allocated": True,
        "train_id": train_id,
        "rakes_assigned": [r["rake_id"] for r in allocated]
    }
