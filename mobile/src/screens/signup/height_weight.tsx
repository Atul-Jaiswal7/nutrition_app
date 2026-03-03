import React, { useMemo, useState } from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";

import { RootStackParamList } from "../../../App";
import { useAuthStore } from "../../store/authStore";
import { OnboardingScaffold, onboardingStyles } from "./OnboardingScaffold";

type Props = NativeStackScreenProps<RootStackParamList, "HeightWeight">;

type UnitSystem = "metric" | "imperial";

export default function HeightWeightScreen({ navigation }: Props) {
  const draft = useAuthStore((state) => state.onboardingDraft);
  const updateOnboarding = useAuthStore((state) => state.updateOnboarding);
  const [unit, setUnit] = useState<UnitSystem>("metric");
  const heightOptions = useMemo(() => Array.from({ length: 121 }, (_, index) => 100 + index), []);
  const weightOptions = useMemo(() => Array.from({ length: 171 }, (_, index) => 30 + index), []);
  const [heightCm, setHeightCm] = useState<number | null>(draft?.heightCm ?? null);
  const [weightKg, setWeightKg] = useState<number | null>(draft?.weightKg ?? null);
  const canProceed = typeof heightCm === "number" && typeof weightKg === "number";

  function onNext() {
    if (!canProceed) return;
    updateOnboarding({ heightCm, weightKg });
    navigation.navigate("Goal");
  }

  return (
    <OnboardingScaffold
      step={5}
      totalSteps={9}
      title="Height & Weight"
      helperText="This will be used to calibrate and customize your plan."
      onBack={() => navigation.goBack()}
      canProceed={canProceed}
      onNext={onNext}
    >
      <View style={onboardingStyles.segmented}>
        <Pressable style={[onboardingStyles.segment, unit === "metric" ? onboardingStyles.segmentActive : null]} onPress={() => setUnit("metric")}>
          <Text style={onboardingStyles.segmentText}>Metric</Text>
        </Pressable>
        <Pressable style={[onboardingStyles.segment, unit === "imperial" ? onboardingStyles.segmentActive : null]} onPress={() => setUnit("imperial")}>
          <Text style={onboardingStyles.segmentText}>Imperial</Text>
        </Pressable>
      </View>

      <View style={styles.headerRow}>
        <Text style={styles.pickerHeader}>Height</Text>
        <Text style={styles.pickerHeader}>Weight</Text>
      </View>

      <View style={styles.pickerRow}>
        <View style={styles.pickerColumn}>
          <ScrollView style={styles.pickerList} showsVerticalScrollIndicator={false}>
            {heightOptions.map((value) => (
              <Pressable key={`height-${value}`} onPress={() => setHeightCm(value)} style={[styles.pickerItem, heightCm === value ? styles.pickerItemSelected : null]}>
                <Text style={[styles.pickerText, heightCm === value ? styles.pickerTextSelected : null]}>
                  {unit === "metric" ? `${value} cm` : `${Math.round(value * 0.393701)} in`}
                </Text>
              </Pressable>
            ))}
          </ScrollView>
        </View>

        <View style={styles.pickerColumn}>
          <ScrollView style={styles.pickerList} showsVerticalScrollIndicator={false}>
            {weightOptions.map((value) => (
              <Pressable key={`weight-${value}`} onPress={() => setWeightKg(value)} style={[styles.pickerItem, weightKg === value ? styles.pickerItemSelected : null]}>
                <Text style={[styles.pickerText, weightKg === value ? styles.pickerTextSelected : null]}>
                  {unit === "metric" ? `${value} kg` : `${Math.round(value * 2.20462)} lb`}
                </Text>
              </Pressable>
            ))}
          </ScrollView>
        </View>
      </View>
    </OnboardingScaffold>
  );
}

const styles = StyleSheet.create({
  headerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    marginTop: 6,
  },
  pickerHeader: {
    flex: 1,
    textAlign: "center",
    fontSize: 20,
    color: "#0d101a",
    fontWeight: "600",
  },
  pickerRow: {
    flexDirection: "row",
    gap: 8,
    marginTop: 6,
  },
  pickerColumn: {
    flex: 1,
    height: 250,
  },
  pickerList: {
    borderTopWidth: 2,
    borderBottomWidth: 2,
    borderTopColor: "#171a24",
    borderBottomColor: "#171a24",
  },
  pickerItem: {
    alignItems: "center",
    justifyContent: "center",
    height: 56,
  },
  pickerItemSelected: {
    backgroundColor: "#ffffff",
  },
  pickerText: {
    fontSize: 20,
    color: "#a7a9b1",
  },
  pickerTextSelected: {
    color: "#101219",
    fontWeight: "700",
  },
});
