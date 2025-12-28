from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

# CORRECT import
from app.api.v1.lights import router

app = FastAPI(title="LuminaSync API - Phase 1", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# CORRECT router usage
app.include_router(router, prefix="/api/v1/lights", tags=["lights"])

@app.get("/health")
async def health():
    return {"status": "Phase 1 ready - Lights API"}
