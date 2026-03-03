from app.schemas.analysis import NutritionSummary


def estimate_nutrition_placeholder(items: list[str], quantity: float = 1.0) -> NutritionSummary:
    """
    Placeholder nutrition logic.
    Replace with USDA FoodData Central mapping and quantity scaling.
    """
    _ = items
    base = {
        "calories": 420.0,
        "protein_g": 32.0,
        "carbs_g": 46.0,
        "fat_g": 12.0,
    }
    return NutritionSummary(
        calories=round(base["calories"] * quantity, 2),
        protein_g=round(base["protein_g"] * quantity, 2),
        carbs_g=round(base["carbs_g"] * quantity, 2),
        fat_g=round(base["fat_g"] * quantity, 2),
    )
