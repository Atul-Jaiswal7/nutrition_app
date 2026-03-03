import json
import sqlite3
from datetime import datetime, timezone
from pathlib import Path

from app.core.config import settings
from app.schemas.analysis import MealLogRequest, MealRecord


def _db_path() -> Path:
    return Path(settings.database_path).resolve()


def get_connection() -> sqlite3.Connection:
    connection = sqlite3.connect(_db_path(), check_same_thread=False)
    connection.row_factory = sqlite3.Row
    return connection


def initialize_database() -> None:
    with get_connection() as connection:
        connection.execute(
            """
            CREATE TABLE IF NOT EXISTS meals (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                user_id TEXT NOT NULL,
                meal_name TEXT NOT NULL,
                quantity REAL NOT NULL,
                unit TEXT NOT NULL,
                items_json TEXT NOT NULL,
                calories REAL NOT NULL,
                protein_g REAL NOT NULL,
                carbs_g REAL NOT NULL,
                fat_g REAL NOT NULL,
                logged_at TEXT NOT NULL
            )
            """
        )
        connection.commit()


def save_meal(payload: MealLogRequest) -> MealRecord:
    logged_at = datetime.now(timezone.utc).isoformat()

    with get_connection() as connection:
        cursor = connection.execute(
            """
            INSERT INTO meals (
                user_id,
                meal_name,
                quantity,
                unit,
                items_json,
                calories,
                protein_g,
                carbs_g,
                fat_g,
                logged_at
            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
            """,
            (
                payload.user_id,
                payload.meal_name,
                payload.quantity,
                payload.unit,
                json.dumps(payload.items),
                payload.calories,
                payload.protein_g,
                payload.carbs_g,
                payload.fat_g,
                logged_at,
            ),
        )
        connection.commit()
        meal_id = int(cursor.lastrowid)

    return MealRecord(
        id=str(meal_id),
        user_id=payload.user_id,
        meal_name=payload.meal_name,
        quantity=payload.quantity,
        unit=payload.unit,
        items=payload.items,
        calories=payload.calories,
        protein_g=payload.protein_g,
        carbs_g=payload.carbs_g,
        fat_g=payload.fat_g,
        logged_at=logged_at,
    )


def list_meals(user_id: str) -> list[MealRecord]:
    with get_connection() as connection:
        rows = connection.execute(
            """
            SELECT
                id,
                user_id,
                meal_name,
                quantity,
                unit,
                items_json,
                calories,
                protein_g,
                carbs_g,
                fat_g,
                logged_at
            FROM meals
            WHERE user_id = ?
            ORDER BY id DESC
            """,
            (user_id,),
        ).fetchall()

    meals: list[MealRecord] = []
    for row in rows:
        meals.append(
            MealRecord(
                id=str(row["id"]),
                user_id=str(row["user_id"]),
                meal_name=str(row["meal_name"]),
                quantity=float(row["quantity"]),
                unit=str(row["unit"]),
                items=json.loads(str(row["items_json"])),
                calories=float(row["calories"]),
                protein_g=float(row["protein_g"]),
                carbs_g=float(row["carbs_g"]),
                fat_g=float(row["fat_g"]),
                logged_at=str(row["logged_at"]),
            )
        )

    return meals
