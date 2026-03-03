import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import type { NavigationProp } from "@react-navigation/native";

import type { RootStackParamList } from "../../../App";

type RouteName = "Dashboard" | "History" | "Capture" | "ManualAdd" | "Profile";

type NavItem = {
  route: RouteName;
  label: string;
  icon: string;
};

const items: NavItem[] = [
  { route: "Dashboard", label: "Home", icon: "🏠" },
  { route: "History", label: "History", icon: "📜" },
  { route: "Capture", label: "Scan", icon: "📷" },
  { route: "ManualAdd", label: "Add", icon: "➕" },
  { route: "Profile", label: "Profile", icon: "👤" },
];

type Props = {
  active: RouteName;
  navigation: NavigationProp<RootStackParamList>;
};

export default function AppBottomNav({ active, navigation }: Props) {
  return (
    <View style={styles.container}>
      {items.map((item) => (
        <Pressable key={item.route} style={styles.item} onPress={() => navigation.navigate(item.route)}>
          <Text style={[styles.icon, active === item.route ? styles.active : null]}>{item.icon}</Text>
          <Text style={[styles.label, active === item.route ? styles.active : null]}>{item.label}</Text>
        </Pressable>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    backgroundColor: "#ffffff",
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#dce5de",
    paddingVertical: 8,
    paddingHorizontal: 4,
    justifyContent: "space-between",
  },
  item: {
    flex: 1,
    alignItems: "center",
    gap: 2,
  },
  icon: {
    fontSize: 16,
    color: "#677779",
  },
  label: {
    fontSize: 11,
    color: "#677779",
    fontWeight: "600",
  },
  active: {
    color: "#1e8a52",
    fontWeight: "800",
  },
});
