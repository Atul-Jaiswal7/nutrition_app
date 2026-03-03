import React, { useMemo, useState } from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";

import { RootStackParamList } from "../../../App";
import { useAuthStore } from "../../store/authStore";
import { OnboardingScaffold, onboardingStyles } from "./OnboardingScaffold";

type Props = NativeStackScreenProps<RootStackParamList, "DesiredWeight">;
type UnitSystem = "metric" | "imperial";

export default function DesiredWeightScreen({ navigation }: Props) {
  const draft = useAuthStore((state) => state.onboardingDraft);
  const updateOnboarding = useAuthStore((state) => state.updateOnboarding);
  const weightOptions = useMemo(() => Array.from({ length: 221 }, (_, index) => 30 + index), []);
  const initialDesiredWeight = draft?.desiredWeightKg ?? draft?.weightKg ?? null;
  const [desiredWeight, setDesiredWeight] = useState<number | null>(initialDesiredWeight);
  const [unit, setUnit] = useState<UnitSystem>("metric");
  const canProceed = typeof desiredWeight === "number" && desiredWeight > 0;

  function onNext() {
    if (!canProceed) return;
    updateOnboarding({ desiredWeightKg: desiredWeight });
    navigation.navigate("TimeReach");
  }

  return (
    <OnboardingScaffold
      step={7}
      totalSteps={9}
      title={"What is your\ndesired weight?"}
      helperText="This helps us determine your fitness goals and create a personalized plan."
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

      <Text style={onboardingStyles.largeMutedText}>{draft?.goal === "maintain" ? "Maintain weight" : "Target weight"}</Text>

      <ScrollView style={styles.pickerList} showsVerticalScrollIndicator={false}>
        {weightOptions.map((value) => (
          <Pressable key={`desired-weight-${value}`} style={[styles.pickerItem, desiredWeight === value ? styles.pickerItemSelected : null]} onPress={() => setDesiredWeight(value)}>
            <Text style={[styles.pickerText, desiredWeight === value ? styles.pickerTextSelected : null]}>
              {unit === "metric" ? `${value} kg` : `${Math.round(value * 2.20462)} lb`}
            </Text>
          </Pressable>
        ))}
      </ScrollView>
    </OnboardingScaffold>
  );
}

const styles = StyleSheet.create({
  pickerList: {
    borderTopWidth: 2,
    borderBottomWidth: 2,
    borderTopColor: "#171a24",
    borderBottomColor: "#171a24",
    maxHeight: 250,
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
