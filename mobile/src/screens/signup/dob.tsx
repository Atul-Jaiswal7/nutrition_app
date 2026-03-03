import React, { useMemo, useState } from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";

import { RootStackParamList } from "../../../App";
import { useAuthStore } from "../../store/authStore";
import { OnboardingScaffold } from "./OnboardingScaffold";

type Props = NativeStackScreenProps<RootStackParamList, "Dob">;

function pad(value: number) {
  return String(value).padStart(2, "0");
}

function isValidDate(year: number, month: number, day: number) {
  const date = new Date(year, month - 1, day);
  return date.getFullYear() === year && date.getMonth() === month - 1 && date.getDate() === day;
}

const monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

export default function DobScreen({ navigation }: Props) {
  const draft = useAuthStore((state) => state.onboardingDraft);
  const updateOnboarding = useAuthStore((state) => state.updateOnboarding);
  const dobParts = draft?.dob?.split("-") ?? [];
  const todayYear = new Date().getFullYear();

  const years = useMemo(() => Array.from({ length: todayYear - 1949 }, (_, index) => 1950 + index).reverse(), [todayYear]);
  const months = useMemo(() => Array.from({ length: 12 }, (_, index) => index + 1), []);
  const days = useMemo(() => Array.from({ length: 31 }, (_, index) => index + 1), []);

  const [year, setYear] = useState<number>(Number(dobParts[0]) || 2000);
  const [month, setMonth] = useState<number>(Number(dobParts[1]) || 1);
  const [day, setDay] = useState<number>(Number(dobParts[2]) || 1);

  const canProceed = isValidDate(year, month, day);
  const formattedDob = `${year}-${pad(month)}-${pad(day)}`;

  function onNext() {
    if (!canProceed) return;
    updateOnboarding({ dob: formattedDob });
    navigation.navigate("HeightWeight");
  }

  return (
    <OnboardingScaffold
      step={4}
      totalSteps={9}
      title={"What's your\ndate of birth?"}
      helperText="This helps us personalize your nutrition and fitness recommendations."
      onBack={() => navigation.goBack()}
      canProceed={canProceed}
      onNext={onNext}
    >
      <View style={styles.headerRow}>
        <Text style={styles.pickerHeader}>Year</Text>
        <Text style={styles.pickerHeader}>Month</Text>
        <Text style={styles.pickerHeader}>Day</Text>
      </View>

      <View style={styles.pickerRow}>
        <PickerColumn values={years} selected={year} onSelect={setYear} format={(value) => String(value)} />
        <PickerColumn values={months} selected={month} onSelect={setMonth} format={(value) => monthNames[value - 1]} />
        <PickerColumn values={days} selected={day} onSelect={setDay} format={(value) => String(value)} />
      </View>

      <View style={styles.tipBox}>
        <Text style={styles.tipText}>Please enter your age (13+ years) to continue</Text>
      </View>
    </OnboardingScaffold>
  );
}

type PickerColumnProps = {
  values: number[];
  selected: number;
  onSelect: (value: number) => void;
  format: (value: number) => string;
};

function PickerColumn({ values, selected, onSelect, format }: PickerColumnProps) {
  return (
    <View style={styles.pickerColumn}>
      <ScrollView style={styles.pickerList} showsVerticalScrollIndicator={false}>
        {values.map((value) => (
          <Pressable key={value} onPress={() => onSelect(value)} style={[styles.pickerItem, value === selected ? styles.pickerItemSelected : null]}>
            <Text style={[styles.pickerText, value === selected ? styles.pickerTextSelected : null]}>{format(value)}</Text>
          </Pressable>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  headerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: 8,
  },
  pickerHeader: {
    flex: 1,
    textAlign: "center",
    fontSize: 18,
    fontWeight: "600",
    color: "#0d101a",
    marginBottom: 10,
  },
  pickerRow: {
    flexDirection: "row",
    gap: 8,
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
  tipBox: {
    borderRadius: 18,
    backgroundColor: "#f7f7fa",
    padding: 18,
    marginTop: 10,
  },
  tipText: {
    fontSize: 16,
    color: "#11141e",
    fontWeight: "600",
  },
});
