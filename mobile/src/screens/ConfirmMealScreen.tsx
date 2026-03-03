import React, { useMemo, useState } from "react";
import { ActivityIndicator, Alert, Image, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from "react-native";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";

import type { RootStackParamList } from "../../App";
import { logMeal } from "../services/api";
import { useAuthStore } from "../store/authStore";
import { useNutritionStore } from "../store/nutritionStore";

type Props = NativeStackScreenProps<RootStackParamList, "ConfirmMeal">;

export default function ConfirmMealScreen({ navigation, route }: Props) {
  const { analysis, imageUri } = route.params;
  const addMeal = useNutritionStore((state) => state.addMeal);
  const currentUserId = useAuthStore((state) => state.currentUserEmail ?? "demo@nutriapp.com");
  const defaultMealName = useMemo(() => (analysis.detected_items.length ? analysis.detected_items.map((item) => item.name).join(" + ") : "Meal"), [analysis.detected_items]);

  const [mealName, setMealName] = useState(defaultMealName);
  const [quantity, setQuantity] = useState("1");
  const [saving, setSaving] = useState(false);

  async function onSave() {
    const parsedQuantity = Number(quantity);
    if (!mealName.trim()) {
      Alert.alert("Validation", "Meal name cannot be empty.");
      return;
    }
    if (!Number.isFinite(parsedQuantity) || parsedQuantity <= 0) {
      Alert.alert("Validation", "Quantity must be greater than 0.");
      return;
    }

    setSaving(true);
    try {
      const nutrition = analysis.nutrition_estimate;
      const response = await logMeal({
        user_id: currentUserId,
        meal_name: mealName.trim(),
        quantity: parsedQuantity,
        unit: "serving",
        items: analysis.detected_items.map((item) => item.name),
        calories: nutrition.calories * parsedQuantity,
        protein_g: nutrition.protein_g * parsedQuantity,
        carbs_g: nutrition.carbs_g * parsedQuantity,
        fat_g: nutrition.fat_g * parsedQuantity,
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

      navigation.navigate("Dashboard");
    } catch (error) {
      Alert.alert("Save failed", error instanceof Error ? error.message : "Unable to save meal");
    } finally {
      setSaving(false);
    }
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Scan Food</Text>
      <Text style={styles.subtitle}>Step 2 of 2</Text>

      <View style={styles.card}>
        <Image source={{ uri: imageUri }} style={styles.preview} />
        <Text style={styles.mealName}>{mealName}</Text>
        <Text style={styles.detectedText}>
          {analysis.detected_items.map((item) => `${item.name} ${Math.round(item.confidence * 100)}%`).join(" • ")}
        </Text>

        <View style={styles.macroRow}>
          <MacroTile label="Calories" value={Math.round(analysis.nutrition_estimate.calories)} />
          <MacroTile label="Protein" value={Math.round(analysis.nutrition_estimate.protein_g)} suffix="g" />
          <MacroTile label="Fats" value={Math.round(analysis.nutrition_estimate.fat_g)} suffix="g" />
        </View>

        <TextInput value={mealName} onChangeText={setMealName} style={styles.input} placeholder="Meal name" />
        <TextInput value={quantity} onChangeText={setQuantity} style={styles.input} keyboardType="decimal-pad" placeholder="Quantity (serving)" />

        <Pressable style={styles.secondaryButton} onPress={() => navigation.navigate("ManualAdd")}>
          <Text style={styles.secondaryButtonText}>Edit in Manual Add</Text>
        </Pressable>
      </View>

      {saving ? (
        <ActivityIndicator size="large" color="#39b54a" />
      ) : (
        <Pressable style={styles.primaryButton} onPress={onSave}>
          <Text style={styles.primaryButtonText}>Add to Today's Intake</Text>
        </Pressable>
      )}
    </ScrollView>
  );
}

function MacroTile({ label, value, suffix = "" }: { label: string; value: number; suffix?: string }) {
  return (
    <View style={styles.macroTile}>
      <Text style={styles.macroValue}>
        {value}
        {suffix}
      </Text>
      <Text style={styles.macroLabel}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 16,
    backgroundColor: "#eff2ee",
    gap: 12,
  },
  title: {
    fontSize: 36 / 2,
    fontWeight: "800",
    color: "#153429",
    marginTop: 6,
  },
  subtitle: {
    color: "#607166",
    fontSize: 13,
  },
  card: {
    backgroundColor: "#ffffff",
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#d6dfd8",
    padding: 12,
    gap: 10,
  },
  preview: {
    width: 52,
    height: 52,
    borderRadius: 12,
  },
  mealName: {
    fontSize: 34 / 2,
    color: "#17251f",
    fontWeight: "800",
  },
  detectedText: {
    color: "#63726b",
    fontSize: 12,
  },
  macroRow: {
    flexDirection: "row",
    gap: 8,
  },
  macroTile: {
    flex: 1,
    borderRadius: 10,
    backgroundColor: "#f7faf8",
    borderWidth: 1,
    borderColor: "#e0e8e2",
    alignItems: "center",
    paddingVertical: 8,
  },
  macroValue: {
    fontWeight: "800",
    color: "#1a2f25",
  },
  macroLabel: {
    marginTop: 2,
    fontSize: 11,
    color: "#66756e",
  },
  input: {
    borderWidth: 1,
    borderColor: "#d0d9d2",
    borderRadius: 10,
    backgroundColor: "#ffffff",
    paddingHorizontal: 10,
    paddingVertical: 10,
    color: "#14221d",
  },
  secondaryButton: {
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#d0d9d2",
    backgroundColor: "#f7faf8",
    height: 44,
    alignItems: "center",
    justifyContent: "center",
  },
  secondaryButtonText: {
    color: "#2b4137",
    fontWeight: "700",
  },
  primaryButton: {
    borderRadius: 12,
    height: 50,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#39b54a",
    marginBottom: 20,
  },
  primaryButtonText: {
    color: "#ffffff",
    fontWeight: "700",
    fontSize: 16,
  },
});
