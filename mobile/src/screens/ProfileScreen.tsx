import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";

import type { RootStackParamList } from "../../App";
import { useAuthStore } from "../store/authStore";
import AppBottomNav from "./components/AppBottomNav";

type Props = NativeStackScreenProps<RootStackParamList, "Profile">;

export default function ProfileScreen({ navigation }: Props) {
  const email = useAuthStore((state) => state.currentUserEmail);
  const users = useAuthStore((state) => state.users);
  const logout = useAuthStore((state) => state.logout);
  const user = users[email ?? "demo@nutriapp.com"];

  function onLogout() {
    logout();
    navigation.reset({ index: 0, routes: [{ name: "Login" }] });
  }

  return (
    <View style={styles.screen}>
      <View style={styles.container}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>{user?.name?.slice(0, 1) ?? "U"}</Text>
        </View>
        <Text style={styles.name}>{user?.name ?? "User"}</Text>
        <Text style={styles.email}>{user?.email ?? ""}</Text>

        <View style={styles.card}>
          <Row label="Age" value={getAge(user?.dob)} />
          <Row label="Gender" value={formatGender(user?.gender)} />
          <Row label="Height" value={typeof user?.heightCm === "number" ? `${user.heightCm} cm` : "--"} />
          <Row label="Weight" value={typeof user?.weightKg === "number" ? `${user.weightKg} kg` : "--"} />
          <Row label="Activity Level" value={formatActivity(user?.activityLevel)} />
          <Row label="Goal" value={formatGoal(user?.goal)} />
          <Row label="Diet" value={formatDiet(user?.diet)} />
        </View>

        <Pressable style={styles.primaryButton} onPress={() => navigation.navigate("Progress")}>
          <Text style={styles.primaryButtonText}>Progress Report</Text>
        </Pressable>
        <Pressable style={styles.dangerButton} onPress={onLogout}>
          <Text style={styles.dangerButtonText}>Log Out</Text>
        </Pressable>
      </View>

      <AppBottomNav active="Profile" navigation={navigation} />
    </View>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.row}>
      <Text style={styles.rowLabel}>{label}</Text>
      <Text style={styles.rowValue}>{value}</Text>
    </View>
  );
}

function getAge(dob?: string) {
  if (!dob) return "--";
  const birthDate = new Date(dob);
  if (Number.isNaN(birthDate.getTime())) return "--";

  const now = new Date();
  let age = now.getFullYear() - birthDate.getFullYear();
  const notHadBirthday = now.getMonth() < birthDate.getMonth() || (now.getMonth() === birthDate.getMonth() && now.getDate() < birthDate.getDate());
  if (notHadBirthday) age -= 1;
  return `${age} years`;
}

function formatGender(value?: string) {
  if (!value) return "--";
  return value[0].toUpperCase() + value.slice(1);
}

function formatGoal(value?: string) {
  if (!value) return "--";
  if (value === "lose") return "Lose Weight";
  if (value === "gain") return "Gain Weight";
  return "Maintain Weight";
}

function formatActivity(value?: string) {
  if (!value) return "--";
  if (value === "no_exercise") return "No Exercise";
  if (value === "lightly_active") return "Lightly Active";
  if (value === "moderately_active") return "Moderately Active";
  return "Very Active";
}

function formatDiet(value?: string) {
  if (!value) return "--";
  if (value === "non_vegetarian") return "Classic";
  if (value === "eggetarian") return "Pescatarian";
  if (value === "vegetarian") return "Vegetarian";
  if (value === "vegan") return "Vegan";
  return value;
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: "#eff2ee",
    padding: 16,
    gap: 10,
  },
  container: {
    flex: 1,
    gap: 10,
  },
  avatar: {
    width: 90,
    height: 90,
    borderRadius: 45,
    alignSelf: "center",
    marginTop: 8,
    backgroundColor: "#cad5cf",
    alignItems: "center",
    justifyContent: "center",
  },
  avatarText: {
    color: "#31403a",
    fontSize: 34,
    fontWeight: "700",
  },
  name: {
    textAlign: "center",
    fontSize: 34 / 2,
    fontWeight: "700",
    color: "#172722",
  },
  email: {
    textAlign: "center",
    color: "#5c6965",
    fontSize: 13,
  },
  card: {
    backgroundColor: "#ffffff",
    borderRadius: 14,
    borderWidth: 1,
    borderColor: "#d6dfd8",
    padding: 12,
    gap: 4,
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    borderBottomWidth: 1,
    borderBottomColor: "#ebefed",
    paddingVertical: 10,
  },
  rowLabel: {
    color: "#283630",
    fontWeight: "600",
  },
  rowValue: {
    color: "#283630",
  },
  primaryButton: {
    backgroundColor: "#39b54a",
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    height: 48,
  },
  primaryButtonText: {
    color: "#ffffff",
    fontWeight: "700",
    fontSize: 16,
  },
  dangerButton: {
    backgroundColor: "#e74b3b",
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    height: 48,
  },
  dangerButtonText: {
    color: "#ffffff",
    fontWeight: "700",
    fontSize: 16,
  },
});
