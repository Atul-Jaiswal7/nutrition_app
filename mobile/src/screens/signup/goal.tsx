import React, { useState } from "react";
import { View } from "react-native";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";

import { RootStackParamList } from "../../../App";
import type { GoalType } from "../../store/authStore";
import { useAuthStore } from "../../store/authStore";
import { OnboardingOptionCard, OnboardingScaffold } from "./OnboardingScaffold";

type Props = NativeStackScreenProps<RootStackParamList, "Goal">;

const options: { label: string; value: GoalType; icon: string }[] = [
  { label: "Lose weight", value: "lose", icon: "🔥" },
  { label: "Gain weight", value: "gain", icon: "⚪" },
  { label: "Maintain weight", value: "maintain", icon: "⚖️" },
];

export default function GoalScreen({ navigation }: Props) {
  const draft = useAuthStore((state) => state.onboardingDraft);
  const updateOnboarding = useAuthStore((state) => state.updateOnboarding);
  const [selected, setSelected] = useState<GoalType | null>(draft?.goal ?? null);
  const canProceed = Boolean(selected);

  function onNext() {
    if (!selected) return;
    updateOnboarding({ goal: selected });
    navigation.navigate("DesiredWeight");
  }

  return (
    <OnboardingScaffold
      step={6}
      totalSteps={9}
      title={"What goal do you\nhave in mind?"}
      helperText="We use this info to calculate and provide the best daily recommendations."
      onBack={() => navigation.goBack()}
      canProceed={canProceed}
      onNext={onNext}
    >
      <View>
        {options.map((option) => (
          <OnboardingOptionCard
            key={option.value}
            label={option.label}
            icon={option.icon}
            selected={selected === option.value}
            onPress={() => setSelected(option.value)}
          />
        ))}
      </View>
    </OnboardingScaffold>
  );
}
