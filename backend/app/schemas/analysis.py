from pydantic import BaseModel, Field


class FoodCandidate(BaseModel):
    name: str
    confidence: float = Field(ge=0.0, le=1.0)


class NutritionSummary(BaseModel):
    calories: float
    protein_g: float
    carbs_g: float
    fat_g: float


class Recommendation(BaseModel):
    title: str
    reason: str


class AnalyzeResponse(BaseModel):
    detected_items: list[FoodCandidate]
    nutrition_estimate: NutritionSummary
    recommendations: list[Recommendation]


class MealLogRequest(BaseModel):
    user_id: str
    meal_name: str
    quantity: float = Field(gt=0)
    unit: str = "serving"
    items: list[str]
    calories: float = Field(ge=0)
    protein_g: float = Field(ge=0)
    carbs_g: float = Field(ge=0)
    fat_g: float = Field(ge=0)


class MealRecord(BaseModel):
    id: str
    user_id: str
    meal_name: str
    quantity: float
    unit: str
    items: list[str]
    calories: float
    protein_g: float
    carbs_g: float
    fat_g: float
    logged_at: str


class MealLogResponse(BaseModel):
    success: bool
    message: str
    meal: MealRecord


class MealListResponse(BaseModel):
    meals: list[MealRecord]
