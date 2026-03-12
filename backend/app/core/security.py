def verify_api_key(key: str):
    if key == "railway-secret":
        return True
    return False
