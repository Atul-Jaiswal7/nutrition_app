from fastapi import APIRouter, File, HTTPException, UploadFile

from app.core.database import list_meals, save_meal
from app.schemas.analysis import (
    AnalyzeResponse,
    MealListResponse,
    MealLogRequest,
    MealLogResponse,
)
from app.services.nutrition import estimate_nutrition_placeholder
from app.services.recommendation import recommend_placeholder
from app.services.vision import detect_food_items_placeholder

router = APIRouter()


@router.get("/health")
def health_check() -> dict[str, str]:
    return {"status": "ok"}


@router.post("/analyze", response_model=AnalyzeResponse)
async def analyze_food_image(image: UploadFile = File(...)) -> AnalyzeResponse:
    _ = image
    detected = detect_food_items_placeholder()
    item_names = [item.name for item in detected]
    nutrition = estimate_nutrition_placeholder(item_names, quantity=1.0)
    recommendations = recommend_placeholder(nutrition)
    return AnalyzeResponse(
        detected_items=detected,
        nutrition_estimate=nutrition,
        recommendations=recommendations,
    )


@router.post("/log-meal", response_model=MealLogResponse)
def log_meal(payload: MealLogRequest) -> MealLogResponse:
    if not payload.user_id.strip():
        raise HTTPException(status_code=400, detail="user_id is required")

    meal = save_meal(payload)
    return MealLogResponse(success=True, message="Meal logged successfully", meal=meal)


@router.get("/meals/{user_id}", response_model=MealListResponse)
def get_meals(user_id: str) -> MealListResponse:
    normalized_user_id = user_id.strip()
    if not normalized_user_id:
        raise HTTPException(status_code=400, detail="user_id is required")

    return MealListResponse(meals=list_meals(normalized_user_id))
