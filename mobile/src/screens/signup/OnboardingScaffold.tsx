import React from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";

type OnboardingScaffoldProps = {
  step: number;
  totalSteps: number;
  title: string;
  subtitle?: string;
  helperText?: string;
  onBack: () => void;
  children: React.ReactNode;
  nextLabel?: string;
  canProceed?: boolean;
  onNext: () => void;
};

export function OnboardingScaffold({
  step,
  totalSteps,
  title,
  subtitle,
  helperText,
  onBack,
  children,
  nextLabel = "Next",
  canProceed = true,
  onNext,
}: OnboardingScaffoldProps) {
  const progress = Math.max(0, Math.min(1, step / totalSteps));

  return (
    <View style={styles.screen}>
      <View style={styles.header}>
        <Pressable onPress={onBack} style={styles.backButton} hitSlop={8}>
          <Text style={styles.backText}>{"<"}</Text>
        </Pressable>
        <View style={styles.progressTrack}>
          <View style={[styles.progressFill, { width: `${progress * 100}%` }]} />
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        <Text style={styles.title}>{title}</Text>
        {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}
        <View style={styles.formArea}>{children}</View>
      </ScrollView>

      <View style={styles.footer}>
        {helperText ? <Text style={styles.helperText}>{helperText}</Text> : null}
        <Pressable style={[styles.nextButton, !canProceed ? styles.nextButtonDisabled : null]} onPress={onNext} disabled={!canProceed}>
          <Text style={[styles.nextText, !canProceed ? styles.nextTextDisabled : null]}>{nextLabel}</Text>
        </Pressable>
      </View>
    </View>
  );
}

type OptionCardProps = {
  label: string;
  selected: boolean;
  onPress: () => void;
  icon?: string;
  description?: string;
};

export function OnboardingOptionCard({ label, selected, onPress, icon, description }: OptionCardProps) {
  return (
    <Pressable style={[styles.optionCard, selected ? styles.optionCardSelected : null]} onPress={onPress}>
      {icon ? <Text style={styles.optionIcon}>{icon}</Text> : null}
      <View style={styles.optionContent}>
        <Text style={[styles.optionLabel, selected ? styles.optionLabelSelected : null]}>{label}</Text>
        {description ? <Text style={[styles.optionDescription, selected ? styles.optionDescriptionSelected : null]}>{description}</Text> : null}
      </View>
    </Pressable>
  );
}

export const onboardingStyles = StyleSheet.create({
  input: {
    borderBottomWidth: 1.5,
    borderBottomColor: "#101010",
    fontSize: 30,
    fontWeight: "700",
    color: "#0b0d18",
    paddingVertical: 10,
    textAlign: "center",
  },
  largeMutedText: {
    fontSize: 18,
    color: "#5a5f6d",
    textAlign: "center",
    marginVertical: 18,
  },
  segmented: {
    flexDirection: "row",
    borderRadius: 999,
    borderWidth: 1,
    borderColor: "#adb3c4",
    overflow: "hidden",
  },
  segment: {
    flex: 1,
    alignItems: "center",
    paddingVertical: 12,
    backgroundColor: "#ffffff",
  },
  segmentActive: {
    backgroundColor: "#eceeff",
  },
  segmentText: {
    fontSize: 17,
    color: "#11131c",
    fontWeight: "600",
  },
});

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: "#f2f2f4",
    paddingHorizontal: 16,
    paddingTop: 16,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    gap: 16,
    marginTop: 4,
  },
  backButton: {
    width: 42,
    height: 42,
    borderRadius: 21,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#ececf8",
  },
  backText: {
    fontSize: 24,
    color: "#0b0d18",
    marginTop: -2,
  },
  progressTrack: {
    flex: 1,
    height: 7,
    borderRadius: 999,
    backgroundColor: "#83889a",
  },
  progressFill: {
    height: 7,
    borderRadius: 999,
    backgroundColor: "#0b0d18",
  },
  content: {
    paddingTop: 28,
    paddingBottom: 20,
  },
  title: {
    fontSize: 58 / 2,
    lineHeight: 70 / 2,
    textAlign: "center",
    color: "#0b0d18",
    fontWeight: "800",
    paddingHorizontal: 12,
  },
  subtitle: {
    marginTop: 10,
    textAlign: "center",
    fontSize: 16,
    color: "#323748",
    paddingHorizontal: 20,
    lineHeight: 24,
  },
  formArea: {
    marginTop: 26,
    gap: 12,
  },
  optionCard: {
    minHeight: 78,
    borderRadius: 18,
    backgroundColor: "#f8f8fa",
    borderWidth: 1,
    borderColor: "#e5e7ef",
    paddingHorizontal: 18,
    paddingVertical: 16,
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  optionCardSelected: {
    backgroundColor: "#7c64f4",
    borderColor: "#7c64f4",
  },
  optionIcon: {
    fontSize: 28,
  },
  optionContent: {
    flex: 1,
  },
  optionLabel: {
    fontSize: 23 / 2,
    color: "#11131c",
    fontWeight: "700",
  },
  optionLabelSelected: {
    color: "#ffffff",
  },
  optionDescription: {
    marginTop: 4,
    fontSize: 12,
    color: "#555b6b",
    lineHeight: 16,
  },
  optionDescriptionSelected: {
    color: "#f0ebff",
  },
  footer: {
    paddingBottom: 20,
    gap: 14,
  },
  helperText: {
    fontSize: 20 / 2,
    color: "#272c3a",
    textAlign: "center",
    lineHeight: 30 / 2,
    paddingHorizontal: 8,
  },
  nextButton: {
    height: 70,
    borderRadius: 36,
    backgroundColor: "#08091b",
    alignItems: "center",
    justifyContent: "center",
  },
  nextButtonDisabled: {
    backgroundColor: "#9a9a9f",
  },
  nextText: {
    fontSize: 20 / 2,
    fontWeight: "700",
    color: "#ffffff",
  },
  nextTextDisabled: {
    color: "#56585f",
  },
});
