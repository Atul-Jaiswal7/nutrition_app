from pathlib import Path

from fastapi.testclient import TestClient

from app.core.config import settings
from app.core.database import initialize_database
from app.main import app


client = TestClient(app)


def test_log_and_fetch_meals(tmp_path: Path):
    settings.database_path = str(tmp_path / "test_nutrition.db")
    initialize_database()

    payload = {
        "user_id": "demo@nutriapp.com",
        "meal_name": "Chicken Bowl",
        "quantity": 1.5,
        "unit": "serving",
        "items": ["grilled chicken", "rice"],
        "calories": 630,
        "protein_g": 42,
        "carbs_g": 54,
        "fat_g": 18,
    }

    create_response = client.post("/api/v1/log-meal", json=payload)
    assert create_response.status_code == 200
    body = create_response.json()
    assert body["success"] is True
    assert body["meal"]["meal_name"] == "Chicken Bowl"

    list_response = client.get("/api/v1/meals/demo@nutriapp.com")
    assert list_response.status_code == 200
    list_body = list_response.json()
    assert len(list_body["meals"]) == 1
    assert list_body["meals"][0]["calories"] == 630
