from pydantic import BaseModel


class Station(BaseModel):
    station_id: str
    name: str
    city: str
