import React, { useState } from "react";
import { View } from "react-native";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";

import { RootStackParamList } from "../../../App";
import type { ActivityLevel } from "../../store/authStore";
import { useAuthStore } from "../../store/authStore";
import { OnboardingOptionCard, OnboardingScaffold } from "./OnboardingScaffold";

type Props = NativeStackScreenProps<RootStackParamList, "Activity">;

const options: { label: string; value: ActivityLevel; description: string }[] = [
  { label: "No exercise", value: "no_exercise", description: "Mostly sitting and minimal physical activity." },
  { label: "Lightly active", value: "lightly_active", description: "Movement a few days a week." },
  { label: "Moderately active", value: "moderately_active", description: "Regular workouts and active routine." },
  { label: "Very active", value: "very_active", description: "High-intensity activity most days." },
];

export default function ActivityScreen({ navigation }: Props) {
  const draft = useAuthStore((state) => state.onboardingDraft);
  const updateOnboarding = useAuthStore((state) => state.updateOnboarding);
  const [selected, setSelected] = useState<ActivityLevel | null>(draft?.activityLevel ?? null);
  const canProceed = Boolean(selected);

  function onNext() {
    if (!selected) return;
    updateOnboarding({ activityLevel: selected });
    navigation.navigate("Dob");
  }

  return (
    <OnboardingScaffold
      step={3}
      totalSteps={9}
      title={"How active are\nyou weekly?"}
      helperText="Activity helps us personalize your calories and macro targets."
      onBack={() => navigation.goBack()}
      canProceed={canProceed}
      onNext={onNext}
    >
      <View>
        {options.map((option) => (
          <OnboardingOptionCard
            key={option.value}
            label={option.label}
            description={option.description}
            selected={selected === option.value}
            onPress={() => setSelected(option.value)}
          />
        ))}
      </View>
    </OnboardingScaffold>
  );
}
