import React, { useMemo } from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";

import type { RootStackParamList } from "../../App";
import { useNutritionStore } from "../store/nutritionStore";
import AppBottomNav from "./components/AppBottomNav";

type Props = NativeStackScreenProps<RootStackParamList, "Progress">;

export default function ProgressScreen({ navigation }: Props) {
  const meals = useNutritionStore((state) => state.meals);

  const weekly = useMemo(() => {
    const now = new Date();
    const points: { label: string; calories: number }[] = [];

    for (let i = 6; i >= 0; i -= 1) {
      const day = new Date(now);
      day.setDate(now.getDate() - i);
      const key = day.toISOString().slice(0, 10);
      const label = day.toLocaleDateString(undefined, { weekday: "short" });
      const calories = meals.filter((meal) => meal.date.slice(0, 10) === key).reduce((sum, meal) => sum + meal.calories, 0);
      points.push({ label, calories: Math.round(calories) });
    }

    const max = Math.max(1, ...points.map((point) => point.calories));
    const avg = Math.round(points.reduce((sum, point) => sum + point.calories, 0) / points.length);
    return { points, max, avg };
  }, [meals]);

  return (
    <View style={styles.screen}>
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.title}>Progress & Report</Text>
        <Text style={styles.subtitle}>Last 7 days calorie trend</Text>

        <View style={styles.chartCard}>
          <View style={styles.chart}>
            {weekly.points.map((point) => (
              <View key={point.label} style={styles.barGroup}>
                <View style={[styles.bar, { height: `${(point.calories / weekly.max) * 100}%` }]} />
                <Text style={styles.barLabel}>{point.label}</Text>
              </View>
            ))}
          </View>
        </View>

        <View style={styles.statsRow}>
          <View style={styles.statCard}>
            <Text style={styles.statTitle}>Weekly Avg</Text>
            <Text style={styles.statValue}>{weekly.avg} kcal</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statTitle}>Best Day</Text>
            <Text style={styles.statValue}>{Math.max(...weekly.points.map((point) => point.calories))} kcal</Text>
          </View>
        </View>

        <Text style={styles.message}>Not just better, measurably better.</Text>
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
    fontSize: 34 / 2,
    fontWeight: "800",
    color: "#153328",
    marginTop: 8,
  },
  subtitle: {
    color: "#5e6f66",
    fontSize: 13,
  },
  chartCard: {
    backgroundColor: "#ffffff",
    borderWidth: 1,
    borderColor: "#d6dfd8",
    borderRadius: 16,
    padding: 12,
  },
  chart: {
    height: 180,
    flexDirection: "row",
    alignItems: "flex-end",
    justifyContent: "space-between",
  },
  barGroup: {
    alignItems: "center",
    flex: 1,
  },
  bar: {
    width: 24,
    minHeight: 4,
    borderTopLeftRadius: 8,
    borderTopRightRadius: 8,
    backgroundColor: "#4cb85f",
  },
  barLabel: {
    marginTop: 6,
    fontSize: 11,
    color: "#5f6a63",
  },
  statsRow: {
    flexDirection: "row",
    gap: 10,
  },
  statCard: {
    flex: 1,
    backgroundColor: "#ffffff",
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#d6dfd8",
    padding: 12,
  },
  statTitle: {
    color: "#5e6f66",
    fontSize: 12,
  },
  statValue: {
    marginTop: 4,
    color: "#16382c",
    fontSize: 20 / 2,
    fontWeight: "800",
  },
  message: {
    textAlign: "center",
    color: "#23322f",
    fontSize: 16,
    marginTop: 8,
  },
});
