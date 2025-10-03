from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from .routers import data
from .config import settings

app = FastAPI(
    title="Regional Job Intelligence API",
    description="API for providing job market insights to Indian universities.",
    version="1.0.0"
)

# CORS (Cross-Origin Resource Sharing)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # In production, restrict this to your frontend's domain
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include the API router
app.include_router(data.router, prefix=settings.API_V1_STR, tags=["Data"])

@app.get("/", tags=["Root"])
def read_root():
    return {"message": "Welcome to the SkillSphere Intelligence API"}