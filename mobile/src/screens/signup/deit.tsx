import React, { useState } from "react";
import { View } from "react-native";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";

import { RootStackParamList } from "../../../App";
import type { DietType } from "../../store/authStore";
import { useAuthStore } from "../../store/authStore";
import { OnboardingOptionCard, OnboardingScaffold } from "./OnboardingScaffold";

type Props = NativeStackScreenProps<RootStackParamList, "Diet">;

const options: { label: string; value: DietType; icon: string }[] = [
  { label: "Classic", value: "non_vegetarian", icon: "🍽️" },
  { label: "Pescatarian", value: "eggetarian", icon: "🐟" },
  { label: "Vegetarian", value: "vegetarian", icon: "🥦" },
  { label: "Vegan", value: "vegan", icon: "🥑" },
];

export default function DietScreen({ navigation }: Props) {
  const draft = useAuthStore((state) => state.onboardingDraft);
  const updateOnboarding = useAuthStore((state) => state.updateOnboarding);
  const completeOnboarding = useAuthStore((state) => state.completeOnboarding);
  const [selected, setSelected] = useState<DietType | null>(draft?.diet ?? null);
  const canProceed = Boolean(selected);

  function onFinish() {
    if (!selected) return;
    updateOnboarding({ diet: selected });

    const isCompleted = completeOnboarding();
    if (!isCompleted) return;

    navigation.reset({
      index: 0,
      routes: [{ name: "Dashboard" }],
    });
  }

  return (
    <OnboardingScaffold
      step={9}
      totalSteps={9}
      title={"Do you follow a\nspecific diet?"}
      helperText="Diet preferences help us customize your meal recommendations."
      onBack={() => navigation.goBack()}
      canProceed={canProceed}
      nextLabel="Finish"
      onNext={onFinish}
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
