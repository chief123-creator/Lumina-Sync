from fastapi import APIRouter, Query, HTTPException
from typing import List

from app.models.schemas import LightsSeriesResponse, LightsSnapshotResponse
from app.services import lights_service

router = APIRouter()

@router.get("/series", response_model=LightsSeriesResponse)
async def get_series(
    city: str = Query(..., description="City name"),
    start_year: int = Query(2016, ge=2012, le=2025),
    end_year: int = Query(2024, ge=2012, le=2025)
):
    if start_year > end_year:
        raise HTTPException(400, "start_year must be <= end_year")
    
    years, sol = lights_service.get_sol_series(city, start_year, end_year)
    return LightsSeriesResponse(city=city, years=years, sol=sol)

@router.get("/snapshot", response_model=LightsSnapshotResponse)
async def get_snapshot(
    city: str = Query(..., description="City name"),
    year: int = Query(2020, ge=2012, le=2025)
):
    snapshot = lights_service.get_sol_snapshot(city, year)
    return LightsSnapshotResponse(**snapshot)

@router.get("/cities")
async def get_cities() -> List[str]:
    return lights_service.CITIES
