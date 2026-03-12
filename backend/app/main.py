from fastapi import FastAPI

from app.api.routes_rakes import router as rake_router
from app.api.routes_trains import router as train_router
from app.api.routes_simulation import router as simulation_router
from app.api.routes_ai import router as ai_router

from app.api.routes_stations import router as station_router
from app.api.routes_allocation import router as allocation_router
from app.api.routes_dashboard import router as dashboard_router

app = FastAPI(
    title="Railway Rake Optimization System",
    version="1.0.0"
)

@app.get("/")
async def root():
    return {"message": "Railway Backend Running"}

app.include_router(rake_router)
app.include_router(train_router)
app.include_router(simulation_router)
app.include_router(ai_router)

app.include_router(station_router)
app.include_router(allocation_router)
app.include_router(dashboard_router)