import React, { useCallback, useMemo } from "react";
import { ImageBackground, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { useFocusEffect } from "@react-navigation/native";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";

import type { RootStackParamList } from "../../App";
import { useAuthStore } from "../store/authStore";
import { useNutritionStore } from "../store/nutritionStore";
import AppBottomNav from "./components/AppBottomNav";

type Props = NativeStackScreenProps<RootStackParamList, "Dashboard">;

const dailyTargetKcal = 2500;

export default function DashboardScreen({ navigation }: Props) {
  const meals = useNutritionStore((state) => state.meals);
  const loadMeals = useNutritionStore((state) => state.loadMeals);
  const currentUserId = useAuthStore((state) => state.currentUserEmail ?? "demo@nutriapp.com");
  const users = useAuthStore((state) => state.users);

  useFocusEffect(
    useCallback(() => {
      void loadMeals(currentUserId);
    }, [currentUserId, loadMeals]),
  );

  const stats = useMemo(() => {
    const todayKey = new Date().toISOString().slice(0, 10);
    const todaysMeals = meals.filter((meal) => meal.date.slice(0, 10) === todayKey);
    const calories = todaysMeals.reduce((sum, meal) => sum + meal.calories, 0);
    const protein = todaysMeals.reduce((sum, meal) => sum + meal.protein, 0);
    const carbs = todaysMeals.reduce((sum, meal) => sum + meal.carbs, 0);
    const fat = todaysMeals.reduce((sum, meal) => sum + meal.fat, 0);
    return { calories, protein, carbs, fat };
  }, [meals]);

  const progress = Math.max(0, Math.min(100, Math.round((stats.calories / dailyTargetKcal) * 100)));
  const name = users[currentUserId]?.name ?? "User";

  return (
    <View style={styles.screen}>
      <ScrollView contentContainerStyle={styles.container}>
        <ImageBackground source={require("../../assets/images/backgroud.jpeg")} style={styles.hero} imageStyle={styles.heroImage}>
          <View style={styles.heroOverlay}>
            <Text style={styles.greeting}>Good Morning, {name} 🔥</Text>
            <View style={styles.ringCard}>
              <Text style={styles.kcalValue}>{Math.round(stats.calories)}</Text>
              <Text style={styles.kcalLabel}>kcal</Text>
              <View style={styles.progressTrack}>
                <View style={[styles.progressFill, { width: `${progress}%` }]} />
              </View>
              <Text style={styles.targetText}>Today {dailyTargetKcal}</Text>
            </View>
          </View>
        </ImageBackground>

        <View style={styles.macroRow}>
          <MacroCard title="Carbs" value={Math.round(stats.carbs)} />
          <MacroCard title="Protein" value={Math.round(stats.protein)} />
          <MacroCard title="Fat" value={Math.round(stats.fat)} />
        </View>

        <View style={styles.actionRow}>
          <ActionButton label="Scan Food" onPress={() => navigation.navigate("Capture")} />
          <ActionButton label="Add Manually" onPress={() => navigation.navigate("ManualAdd")} />
          <ActionButton label="Progress" onPress={() => navigation.navigate("Progress")} />
        </View>

        <Pressable style={styles.historyButton} onPress={() => navigation.navigate("History")}>
          <Text style={styles.historyText}>Open Detailed History</Text>
        </Pressable>
      </ScrollView>

      <AppBottomNav active="Dashboard" navigation={navigation} />
    </View>
  );
}

function MacroCard({ title, value }: { title: string; value: number }) {
  return (
    <View style={styles.macroCard}>
      <Text style={styles.macroValue}>{value}</Text>
      <Text style={styles.macroLabel}>{title}</Text>
    </View>
  );
}

function ActionButton({ label, onPress }: { label: string; onPress: () => void }) {
  return (
    <Pressable style={styles.actionButton} onPress={onPress}>
      <Text style={styles.actionLabel}>{label}</Text>
    </Pressable>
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
  hero: {
    minHeight: 260,
    borderRadius: 22,
    overflow: "hidden",
  },
  heroImage: {
    borderRadius: 22,
  },
  heroOverlay: {
    flex: 1,
    backgroundColor: "rgba(4, 46, 29, 0.75)",
    padding: 14,
    justifyContent: "space-between",
  },
  greeting: {
    color: "#f2fff7",
    fontSize: 20 / 2,
    fontWeight: "700",
  },
  ringCard: {
    alignSelf: "center",
    width: 210,
    backgroundColor: "#ffffff",
    borderRadius: 18,
    paddingVertical: 16,
    paddingHorizontal: 14,
    alignItems: "center",
  },
  kcalValue: {
    fontSize: 44 / 2,
    fontWeight: "800",
    color: "#17372b",
  },
  kcalLabel: {
    color: "#5d6c66",
    marginTop: -4,
  },
  progressTrack: {
    width: "100%",
    height: 8,
    borderRadius: 999,
    backgroundColor: "#e3ebe5",
    marginTop: 8,
  },
  progressFill: {
    height: 8,
    borderRadius: 999,
    backgroundColor: "#39b54a",
  },
  targetText: {
    marginTop: 6,
    color: "#5b6964",
    fontSize: 12,
  },
  macroRow: {
    flexDirection: "row",
    gap: 10,
  },
  macroCard: {
    flex: 1,
    backgroundColor: "#ffffff",
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#d6dfd8",
    paddingVertical: 12,
    alignItems: "center",
  },
  macroValue: {
    fontSize: 20 / 2,
    fontWeight: "800",
    color: "#123126",
  },
  macroLabel: {
    marginTop: 3,
    color: "#5e6f67",
    fontSize: 12,
  },
  actionRow: {
    flexDirection: "row",
    gap: 8,
  },
  actionButton: {
    flex: 1,
    backgroundColor: "#ffffff",
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#d6dfd8",
    alignItems: "center",
    paddingVertical: 12,
  },
  actionLabel: {
    color: "#16352a",
    fontWeight: "700",
    fontSize: 12,
    textAlign: "center",
  },
  historyButton: {
    backgroundColor: "#39b54a",
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    height: 48,
  },
  historyText: {
    color: "#ffffff",
    fontWeight: "700",
    fontSize: 16,
  },
});
