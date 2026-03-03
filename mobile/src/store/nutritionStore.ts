import { create } from "zustand";

import { fetchMeals, type ApiMealRecord } from "../services/api";

export type MealEntry = {
  id: string;
  userId: string;
  date: string;
  mealName: string;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  items: string[];
  quantity: number;
  unit: string;
};

type NutritionState = {
  meals: MealEntry[];
  loadingMeals: boolean;
  mealsError: string | null;
  addMeal: (meal: MealEntry) => void;
  setMeals: (meals: MealEntry[]) => void;
  loadMeals: (userId: string) => Promise<void>;
};

function mapApiMealToStoreMeal(meal: ApiMealRecord): MealEntry {
  return {
    id: meal.id,
    userId: meal.user_id,
    date: meal.logged_at,
    mealName: meal.meal_name,
    calories: meal.calories,
    protein: meal.protein_g,
    carbs: meal.carbs_g,
    fat: meal.fat_g,
    items: meal.items,
    quantity: meal.quantity,
    unit: meal.unit,
  };
}

export const useNutritionStore = create<NutritionState>((set) => ({
  meals: [],
  loadingMeals: false,
  mealsError: null,
  addMeal: (meal) => set((state) => ({ meals: [meal, ...state.meals] })),
  setMeals: (meals) => set({ meals }),
  loadMeals: async (userId) => {
    set({ loadingMeals: true, mealsError: null });

    try {
      const apiMeals = await fetchMeals(userId);
      set({ meals: apiMeals.map(mapApiMealToStoreMeal), loadingMeals: false, mealsError: null });
    } catch (error) {
      set({ loadingMeals: false, mealsError: error instanceof Error ? error.message : "Failed to load meals" });
    }
  },
}));
