import React, { useMemo, useState } from "react";
import { Alert, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from "react-native";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";

import type { RootStackParamList } from "../../App";
import { logMeal } from "../services/api";
import { useAuthStore } from "../store/authStore";
import { useNutritionStore } from "../store/nutritionStore";
import AppBottomNav from "./components/AppBottomNav";

type Props = NativeStackScreenProps<RootStackParamList, "ManualAdd">;

type CatalogFood = {
  id: string;
  name: string;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
};

const foodCatalog: CatalogFood[] = [
  { id: "dal", name: "Dal Tadka", calories: 120, protein: 7, carbs: 14, fat: 4 },
  { id: "paneer", name: "Paneer Curry", calories: 178, protein: 14, carbs: 8, fat: 10 },
  { id: "banana", name: "Banana", calories: 89, protein: 1, carbs: 23, fat: 0.3 },
  { id: "rice", name: "Cooked Rice", calories: 130, protein: 2.4, carbs: 28, fat: 0.2 },
  { id: "roti", name: "Roti", calories: 100, protein: 3, carbs: 20, fat: 1 },
  { id: "chicken", name: "Grilled Chicken", calories: 165, protein: 31, carbs: 0, fat: 3.6 },
];

export default function ManualAddScreen({ navigation }: Props) {
  const currentUserId = useAuthStore((state) => state.currentUserEmail ?? "demo@nutriapp.com");
  const addMeal = useNutritionStore((state) => state.addMeal);

  const [query, setQuery] = useState("");
  const [grams, setGrams] = useState("150");
  const [savingId, setSavingId] = useState<string | null>(null);

  const filtered = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    if (!normalized) return foodCatalog;
    return foodCatalog.filter((food) => food.name.toLowerCase().includes(normalized));
  }, [query]);

  async function onAddFood(food: CatalogFood) {
    const qty = Number(grams);
    if (!Number.isFinite(qty) || qty <= 0) {
      Alert.alert("Invalid quantity", "Enter quantity in grams greater than 0.");
      return;
    }

    const multiplier = qty / 100;
    setSavingId(food.id);
    try {
      const response = await logMeal({
        user_id: currentUserId,
        meal_name: food.name,
        quantity: qty,
        unit: "g",
        items: [food.name],
        calories: food.calories * multiplier,
        protein_g: food.protein * multiplier,
        carbs_g: food.carbs * multiplier,
        fat_g: food.fat * multiplier,
      });

      addMeal({
        id: response.meal.id,
        userId: response.meal.user_id,
        date: response.meal.logged_at,
        mealName: response.meal.meal_name,
        calories: response.meal.calories,
        protein: response.meal.protein_g,
        carbs: response.meal.carbs_g,
        fat: response.meal.fat_g,
        items: response.meal.items,
        quantity: response.meal.quantity,
        unit: response.meal.unit,
      });
    } catch (error) {
      Alert.alert("Add failed", error instanceof Error ? error.message : "Unable to add food");
    } finally {
      setSavingId(null);
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Manual Add Food</Text>
      <TextInput
        style={styles.input}
        value={query}
        onChangeText={setQuery}
        placeholder="Search food name..."
        placeholderTextColor="#818999"
      />
      <TextInput
        style={styles.input}
        value={grams}
        onChangeText={setGrams}
        keyboardType="numeric"
        placeholder="Quantity (grams)"
        placeholderTextColor="#818999"
      />

      <ScrollView contentContainerStyle={styles.list}>
        {filtered.map((food) => (
          <View key={food.id} style={styles.foodRow}>
            <View>
              <Text style={styles.foodName}>{food.name}</Text>
              <Text style={styles.foodMeta}>
                {food.calories} kcal | P {food.protein} C {food.carbs} F {food.fat}
              </Text>
            </View>
            <Pressable style={styles.addButton} onPress={() => onAddFood(food)} disabled={savingId === food.id}>
              <Text style={styles.addButtonText}>{savingId === food.id ? "..." : "+"}</Text>
            </Pressable>
          </View>
        ))}
      </ScrollView>

      <AppBottomNav active="ManualAdd" navigation={navigation} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: "#f2f4f2",
    gap: 10,
  },
  title: {
    fontSize: 36 / 2,
    fontWeight: "800",
    color: "#12382d",
    marginTop: 8,
  },
  input: {
    backgroundColor: "#ffffff",
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#d2dbd4",
    paddingHorizontal: 12,
    paddingVertical: 12,
    fontSize: 16,
    color: "#0e1a1a",
  },
  list: {
    gap: 10,
    paddingBottom: 8,
  },
  foodRow: {
    borderRadius: 14,
    backgroundColor: "#ffffff",
    borderWidth: 1,
    borderColor: "#d7dfd8",
    padding: 12,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  foodName: {
    fontSize: 17,
    fontWeight: "700",
    color: "#15241f",
  },
  foodMeta: {
    marginTop: 2,
    color: "#5f6e67",
    fontSize: 12,
  },
  addButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: "#39b54a",
    alignItems: "center",
    justifyContent: "center",
  },
  addButtonText: {
    color: "#ffffff",
    fontSize: 20,
    fontWeight: "700",
    lineHeight: 24,
  },
});
