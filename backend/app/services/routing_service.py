def calculate_route(source, destination):

    route = [
        source,
        "JUNCTION_NODE",
        destination
    ]

    return {
        "source": source,
        "destination": destination,
        "route": route
    }
