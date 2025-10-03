import os
from pydantic_settings import BaseSettings

class Settings(BaseSettings):
    """
    Application settings configuration.
    """
    DATABASE_URL: str = os.getenv("DATABASE_URL", "postgresql://rjob:secret@localhost:5432/rjobdb")
    API_V1_STR: str = "/api/v1"

    class Config:
        case_sensitive = True

settings = Settings()