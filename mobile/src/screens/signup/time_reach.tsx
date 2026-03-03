import React, { useState } from "react";
import { View } from "react-native";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";

import { RootStackParamList } from "../../../App";
import type { TimeReach } from "../../store/authStore";
import { useAuthStore } from "../../store/authStore";
import { OnboardingOptionCard, OnboardingScaffold } from "./OnboardingScaffold";

type Props = NativeStackScreenProps<RootStackParamList, "TimeReach">;

const options: { label: string; value: TimeReach; icon: string; description: string }[] = [
  { label: "Slow and steady", value: "slow_and_steady", icon: "🐢", description: "Smaller weekly changes with low pressure." },
  { label: "Recommended", value: "recommended", icon: "✨", description: "Balanced pace for most people." },
  { label: "Fast track", value: "fast_track", icon: "🧭", description: "Quick changes, higher commitment." },
];

export default function TimeReachScreen({ navigation }: Props) {
  const draft = useAuthStore((state) => state.onboardingDraft);
  const updateOnboarding = useAuthStore((state) => state.updateOnboarding);
  const [selected, setSelected] = useState<TimeReach | null>(draft?.timeReach ?? null);
  const canProceed = Boolean(selected);

  function onNext() {
    if (!selected) return;
    updateOnboarding({ timeReach: selected });
    navigation.navigate("Diet");
  }

  return (
    <OnboardingScaffold
      step={8}
      totalSteps={9}
      title={"How fast do you\nwant to reach your goal?"}
      helperText="A steady pace helps you reach your goal in a healthy way."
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
            description={selected === option.value ? option.description : undefined}
            selected={selected === option.value}
            onPress={() => setSelected(option.value)}
          />
        ))}
      </View>
    </OnboardingScaffold>
  );
}
