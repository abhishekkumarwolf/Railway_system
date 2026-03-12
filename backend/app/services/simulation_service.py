async def simulate_allocation(train_id, available_rakes):

    if available_rakes > 0:

        return {
            "allocation_possible": True,
            "message": f"Train {train_id} can be allocated rakes"
        }

    return {
        "allocation_possible": False,
        "message": "No rakes available"
    }
