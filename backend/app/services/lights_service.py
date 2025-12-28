import numpy as np
from typing import List, Tuple, Dict

# Mock SOL data for 6 cities (2012-2025) - deterministic curves
CITIES = ["Indore", "Mumbai", "Delhi", "Lagos", "Nairobi", "Jakarta"]
BASELINE_SOL = {
    "Indore": 1.0, "Mumbai": 2.5, "Delhi": 2.2, 
    "Lagos": 1.4, "Nairobi": 0.9, "Jakarta": 2.0
}

def generate_sol_series(city: str) -> Dict[int, float]:
    """Generate realistic SOL growth curve for city."""
    if city not in CITIES:
        raise ValueError(f"City '{city}' not supported")
    
    # Simple integer seeds per city
    city_seeds = {"Indore": 42, "Mumbai": 43, "Delhi": 44, "Lagos": 45, "Nairobi": 46, "Jakarta": 47}
    np.random.seed(city_seeds[city])
    
    baseline = BASELINE_SOL[city]
    series = {}
    
    sol = baseline * 1000
    for year in range(2012, 2026):
        growth = 1.05 + np.random.uniform(-0.02, 0.03)
        sol *= growth
        series[year] = float(sol)
    
    return series


# Pre-generate all city series
SOL_DATA = {city: generate_sol_series(city) for city in CITIES}

def get_sol_series(city: str, start_year: int, end_year: int) -> Tuple[List[int], List[float]]:
    """Get SOL time series for city and year range."""
    years = list(range(max(2012, start_year), min(2026, end_year + 1)))
    sol = [SOL_DATA[city][year] for year in years]
    return years, sol

def get_sol_snapshot(city: str, year: int) -> Dict:
    """Get single year snapshot with percentile ranking."""
    if year not in SOL_DATA[city]:
        raise ValueError(f"Year {year} out of range (2012-2025)")
    
    sol_value = SOL_DATA[city][year]
    
    # Percentile vs other cities that year
    all_cities_sol = [SOL_DATA[c][year] for c in CITIES]
    percentile = np.mean([1 if x <= sol_value else 0 for x in all_cities_sol])
    
    # Intensity label
    if percentile >= 0.8:
        label = "VERY_HIGH"
    elif percentile >= 0.6:
        label = "HIGH"
    elif percentile >= 0.4:
        label = "MEDIUM"
    else:
        label = "LOW"
    
    return {
        "city": city,
        "year": year,
        "sol": sol_value,
        "percentile": float(percentile),
        "intensity_label": label
    }
