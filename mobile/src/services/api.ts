import { Platform } from "react-native";

export type AnalyzeResult = {
  detected_items: { name: string; confidence: number }[];
  nutrition_estimate: {
    calories: number;
    protein_g: number;
    carbs_g: number;
    fat_g: number;
  };
  recommendations: { title: string; reason: string }[];
};

export type ApiMealRecord = {
  id: string;
  user_id: string;
  meal_name: string;
  quantity: number;
  unit: string;
  items: string[];
  calories: number;
  protein_g: number;
  carbs_g: number;
  fat_g: number;
  logged_at: string;
};

export type LogMealPayload = {
  user_id: string;
  meal_name: string;
  quantity: number;
  unit: string;
  items: string[];
  calories: number;
  protein_g: number;
  carbs_g: number;
  fat_g: number;
};

const API_BASE_URL =
  process.env.EXPO_PUBLIC_API_BASE_URL ??
  (process.env.EXPO_PUBLIC_DEV_SERVER_IP ? `http://${process.env.EXPO_PUBLIC_DEV_SERVER_IP}:8000/api/v1` : undefined) ??
  (Platform.OS === "android" ? "http://10.0.2.2:8000/api/v1" : "http://localhost:8000/api/v1");

async function parseApiError(response: Response): Promise<string> {
  try {
    const body = await response.json();
    if (body?.detail) {
      return typeof body.detail === "string" ? body.detail : "Request failed";
    }
  } catch {
    // Ignore parsing errors and fall back to status text.
  }

  return response.statusText || "Request failed";
}

export async function analyzeFood(imageUri: string): Promise<AnalyzeResult> {
  const formData = new FormData();
  formData.append(
    "image",
    {
      uri: imageUri,
      name: "meal.jpg",
      type: "image/jpeg",
    } as never,
  );

  const response = await fetch(`${API_BASE_URL}/analyze`, {
    method: "POST",
    body: formData,
  });

  if (!response.ok) {
    throw new Error(await parseApiError(response));
  }

  return (await response.json()) as AnalyzeResult;
}

export async function logMeal(payload: LogMealPayload): Promise<{ success: boolean; message: string; meal: ApiMealRecord }> {
  const response = await fetch(`${API_BASE_URL}/log-meal`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    throw new Error(await parseApiError(response));
  }

  return (await response.json()) as { success: boolean; message: string; meal: ApiMealRecord };
}

export async function fetchMeals(userId: string): Promise<ApiMealRecord[]> {
  const response = await fetch(`${API_BASE_URL}/meals/${encodeURIComponent(userId)}`);

  if (!response.ok) {
    throw new Error(await parseApiError(response));
  }

  const body = (await response.json()) as { meals: ApiMealRecord[] };
  return body.meals;
}

export async function checkBackendHealth(): Promise<boolean> {
  const response = await fetch(`${API_BASE_URL}/health`);
  return response.ok;
}
