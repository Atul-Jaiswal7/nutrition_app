import React, { useState } from "react";
import { View } from "react-native";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";

import { RootStackParamList } from "../../../App";
import type { Gender } from "../../store/authStore";
import { useAuthStore } from "../../store/authStore";
import { OnboardingOptionCard, OnboardingScaffold } from "./OnboardingScaffold";

type Props = NativeStackScreenProps<RootStackParamList, "Gender">;

const options: { label: string; value: Gender }[] = [
  { label: "Male", value: "male" },
  { label: "Female", value: "female" },
  { label: "Other", value: "other" },
];

export default function GenderScreen({ navigation }: Props) {
  const draft = useAuthStore((state) => state.onboardingDraft);
  const updateOnboarding = useAuthStore((state) => state.updateOnboarding);
  const [selected, setSelected] = useState<Gender | null>(draft?.gender ?? null);
  const canProceed = Boolean(selected);

  function onNext() {
    if (!selected) return;
    updateOnboarding({ gender: selected });
    navigation.navigate("Activity");
  }

  return (
    <OnboardingScaffold
      step={2}
      totalSteps={9}
      title={"What's your\ngender?"}
      helperText="Gender helps us provide more personalized nutrition recommendations."
      onBack={() => navigation.goBack()}
      canProceed={canProceed}
      onNext={onNext}
    >
      <View>
        {options.map((option) => (
          <OnboardingOptionCard
            key={option.value}
            label={option.label}
            selected={selected === option.value}
            onPress={() => setSelected(option.value)}
          />
        ))}
      </View>
    </OnboardingScaffold>
  );
}
