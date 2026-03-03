import React, { useCallback, useMemo } from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { useFocusEffect } from "@react-navigation/native";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";

import type { RootStackParamList } from "../../App";
import { useAuthStore } from "../store/authStore";
import { useNutritionStore } from "../store/nutritionStore";
import AppBottomNav from "./components/AppBottomNav";

type Props = NativeStackScreenProps<RootStackParamList, "History">;

export default function HistoryScreen({ navigation }: Props) {
  const meals = useNutritionStore((state) => state.meals);
  const loadMeals = useNutritionStore((state) => state.loadMeals);
  const loadingMeals = useNutritionStore((state) => state.loadingMeals);
  const mealsError = useNutritionStore((state) => state.mealsError);
  const currentUserId = useAuthStore((state) => state.currentUserEmail ?? "demo@nutriapp.com");

  useFocusEffect(
    useCallback(() => {
      void loadMeals(currentUserId);
    }, [currentUserId, loadMeals]),
  );

  const grouped = useMemo(() => {
    const byDay = new Map<string, typeof meals>();
    meals.forEach((meal) => {
      const key = meal.date.slice(0, 10);
      const current = byDay.get(key) ?? [];
      current.push(meal);
      byDay.set(key, current);
    });
    return Array.from(byDay.entries()).sort((a, b) => (a[0] < b[0] ? 1 : -1));
  }, [meals]);

  return (
    <View style={styles.screen}>
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.title}>History</Text>
        <Text style={styles.subtitle}>Your logged meals by day</Text>
        {loadingMeals ? <Text style={styles.meta}>Loading meals...</Text> : null}
        {mealsError ? <Text style={styles.error}>{mealsError}</Text> : null}

        {grouped.length === 0 ? <Text style={styles.meta}>No meals logged yet.</Text> : null}

        {grouped.map(([day, dayMeals]) => {
          const kcal = Math.round(dayMeals.reduce((sum, meal) => sum + meal.calories, 0));
          return (
            <View key={day} style={styles.dayCard}>
              <View style={styles.dayHeader}>
                <Text style={styles.dayTitle}>{new Date(day).toDateString()}</Text>
                <Text style={styles.dayKcal}>{kcal} kcal</Text>
              </View>
              {dayMeals.map((meal) => (
                <View key={meal.id} style={styles.mealRow}>
                  <View>
                    <Text style={styles.mealName}>{meal.mealName}</Text>
                    <Text style={styles.mealMeta}>
                      Qty {meal.quantity} {meal.unit} | P {Math.round(meal.protein)} C {Math.round(meal.carbs)} F {Math.round(meal.fat)}
                    </Text>
                  </View>
                  <Text style={styles.mealKcal}>{Math.round(meal.calories)} kcal</Text>
                </View>
              ))}
            </View>
          );
        })}

        <Pressable style={styles.progressButton} onPress={() => navigation.navigate("Progress")}>
          <Text style={styles.progressButtonText}>Open Progress & Report</Text>
        </Pressable>
      </ScrollView>

      <AppBottomNav active="History" navigation={navigation} />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: "#eff2ee",
    padding: 16,
    gap: 10,
  },
  container: {
    gap: 12,
    paddingBottom: 8,
  },
  title: {
    fontSize: 36 / 2,
    fontWeight: "800",
    color: "#173529",
    marginTop: 8,
  },
  subtitle: {
    color: "#5f6f67",
    fontSize: 13,
  },
  meta: {
    color: "#677670",
    fontSize: 12,
  },
  error: {
    color: "#b23434",
    fontSize: 12,
  },
  dayCard: {
    borderRadius: 14,
    backgroundColor: "#ffffff",
    borderWidth: 1,
    borderColor: "#d6dfd8",
    padding: 12,
    gap: 8,
  },
  dayHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  dayTitle: {
    color: "#172c22",
    fontWeight: "700",
  },
  dayKcal: {
    color: "#2d3f37",
    fontWeight: "700",
    fontSize: 12,
  },
  mealRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    borderTopWidth: 1,
    borderTopColor: "#eef3ef",
    paddingTop: 8,
  },
  mealName: {
    color: "#182922",
    fontWeight: "700",
  },
  mealMeta: {
    color: "#5e6d66",
    fontSize: 12,
    marginTop: 2,
  },
  mealKcal: {
    color: "#2e4038",
    fontSize: 12,
    fontWeight: "700",
  },
  progressButton: {
    borderRadius: 12,
    height: 48,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#39b54a",
  },
  progressButtonText: {
    color: "#ffffff",
    fontWeight: "700",
    fontSize: 15,
  },
});
