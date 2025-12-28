from pydantic import BaseModel, Field
from typing import List

class LightsSeriesResponse(BaseModel):
    city: str
    years: List[int]
    sol: List[float]
    units: str = "nW/cm² * km²"

class LightsSnapshotResponse(BaseModel):
    city: str
    year: int
    sol: float
    percentile: float
    intensity_label: str
