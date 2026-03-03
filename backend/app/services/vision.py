from app.schemas.analysis import FoodCandidate


def detect_food_items_placeholder() -> list[FoodCandidate]:
    """
    Placeholder for CV inference.
    Replace with model/API integration:
    - Phase 1: Cloud Vision / Rekognition
    - Phase 2: fine-tuned YOLOv8 or EfficientNet
    """
    return [
        FoodCandidate(name="grilled chicken", confidence=0.91),
        FoodCandidate(name="brown rice", confidence=0.84),
        FoodCandidate(name="mixed vegetables", confidence=0.88),
    ]
