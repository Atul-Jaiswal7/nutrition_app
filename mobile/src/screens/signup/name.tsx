import React, { useEffect, useState } from "react";
import { Text, TextInput, View } from "react-native";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";

import { RootStackParamList } from "../../../App";
import { useAuthStore } from "../../store/authStore";
import { OnboardingScaffold, onboardingStyles } from "./OnboardingScaffold";

type Props = NativeStackScreenProps<RootStackParamList, "Name">;

export default function NameScreen({ navigation, route }: Props) {
  const draft = useAuthStore((state) => state.onboardingDraft);
  const beginOnboarding = useAuthStore((state) => state.beginOnboarding);
  const updateOnboarding = useAuthStore((state) => state.updateOnboarding);

  const [name, setName] = useState(draft?.name ?? route.params?.prefillName ?? "");
  const email = draft?.email ?? route.params?.prefillEmail ?? "";
  const canProceed = Boolean(name.trim());

  useEffect(() => {
    if (!draft) {
      beginOnboarding({
        name: route.params?.prefillName ?? "",
        email: route.params?.prefillEmail ?? "",
        authProvider: route.params?.authProvider ?? "other",
      });
    }
  }, [beginOnboarding, draft, route.params?.authProvider, route.params?.prefillEmail, route.params?.prefillName]);

  function onNext() {
    if (!canProceed) return;
    updateOnboarding({ name: name.trim(), email: email.trim(), authProvider: draft?.authProvider ?? route.params?.authProvider ?? "other" });
    navigation.navigate("Gender");
  }

  return (
    <OnboardingScaffold
      step={1}
      totalSteps={9}
      title={"What should we\ncall you"}
      subtitle="Enter a nickname for your profile."
      helperText={email ? `Signed in as ${email}` : "This name will be used in your profile."}
      onBack={() => {
        if (navigation.canGoBack()) {
          navigation.goBack();
          return;
        }
        navigation.navigate("Login");
      }}
      canProceed={canProceed}
      onNext={onNext}
    >
      <View>
        <TextInput
          style={onboardingStyles.input}
          placeholder="Your name"
          placeholderTextColor="#8f94a3"
          value={name}
          onChangeText={setName}
          autoCapitalize="words"
        />
      </View>
    </OnboardingScaffold>
  );
}
