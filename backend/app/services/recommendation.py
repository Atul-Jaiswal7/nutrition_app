from app.schemas.analysis import NutritionSummary, Recommendation


def recommend_placeholder(nutrition: NutritionSummary) -> list[Recommendation]:
    recommendations: list[Recommendation] = []

    if nutrition.protein_g < 25:
        recommendations.append(
            Recommendation(
                title="Increase protein",
                reason="This meal is low in protein for satiety and muscle recovery.",
            )
        )

    if nutrition.calories > 700:
        recommendations.append(
            Recommendation(
                title="Reduce calorie density",
                reason="Try replacing fried items with grilled or steamed options.",
            )
        )

    if not recommendations:
        recommendations.append(
            Recommendation(
                title="Balanced meal",
                reason="Macros look balanced for a standard meal target.",
            )
        )
    return recommendations
