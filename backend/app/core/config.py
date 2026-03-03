from pydantic import BaseModel


class Settings(BaseModel):
    app_name: str = "Smart Nutrition API"
    app_version: str = "0.2.0"
    debug: bool = True
    database_path: str = "nutrition.db"


settings = Settings()
