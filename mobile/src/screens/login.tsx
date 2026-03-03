import React, { useState } from "react";
import { Alert, ImageBackground, Pressable, StyleSheet, Text, TextInput, View } from "react-native";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";

import { RootStackParamList } from "../../App";
import { useAuthStore } from "../store/authStore";

type Props = NativeStackScreenProps<RootStackParamList, "Login">;

const googleProfile = { email: "new.google.user@example.com", name: "Google User", provider: "google" as const };
const otherProfile = { email: "new.other.user@example.com", name: "Other ID User", provider: "other" as const };

export default function LoginScreen({ navigation }: Props) {
  const loginWithEmail = useAuthStore((state) => state.loginWithEmail);
  const loginWithSocial = useAuthStore((state) => state.loginWithSocial);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  function goToDashboard() {
    navigation.reset({
      index: 0,
      routes: [{ name: "Dashboard" }],
    });
  }

  function goToSignUp(prefillName: string, prefillEmail: string, authProvider: "google" | "other") {
    navigation.reset({
      index: 0,
      routes: [{ name: "Name", params: { prefillName, prefillEmail, authProvider } }],
    });
  }

  function onEmailLogin() {
    const status = loginWithEmail(email, password);
    if (status === "success") {
      goToDashboard();
      return;
    }
    if (status === "not_found") {
      Alert.alert("User not found", "Use Google/Other ID to create a new account.");
      return;
    }
    Alert.alert("Wrong password", "Please enter the correct password.");
  }

  function onSocialLogin(provider: "google" | "other") {
    const fallback = provider === "google" ? googleProfile : otherProfile;
    const socialEmail = email.trim() || fallback.email;
    const socialName = fallback.name;
    const status = loginWithSocial({ email: socialEmail, name: socialName, provider });

    if (status === "existing_user") {
      goToDashboard();
      return;
    }
    goToSignUp(socialName, socialEmail, provider);
  }

  return (
    <ImageBackground source={require("../../assets/images/backgroud.jpeg")} style={styles.background} resizeMode="cover">
      <View style={styles.overlay}>
        <Text style={styles.title}>Welcome Back!</Text>
        <Text style={styles.subtitle}>Track your nutrition and reach your goals.</Text>

        <View style={styles.card}>
          <TextInput
            style={styles.input}
            placeholder="Email"
            keyboardType="email-address"
            autoCapitalize="none"
            value={email}
            onChangeText={setEmail}
            placeholderTextColor="#8a8f9d"
          />
          <TextInput
            style={styles.input}
            placeholder="Password"
            secureTextEntry
            value={password}
            onChangeText={setPassword}
            placeholderTextColor="#8a8f9d"
          />

          <Pressable style={styles.primaryButton} onPress={onEmailLogin}>
            <Text style={styles.primaryButtonText}>Log In</Text>
          </Pressable>

          <Pressable style={styles.outlineButton} onPress={() => onSocialLogin("google")}>
            <Text style={styles.outlineButtonText}>Continue with Google</Text>
          </Pressable>

          <Pressable style={styles.outlineButton} onPress={() => onSocialLogin("other")}>
            <Text style={styles.outlineButtonText}>Continue with Other ID</Text>
          </Pressable>
        </View>

        <Text style={styles.hint}>Demo: demo@nutriapp.com / 123456</Text>
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
  },
  overlay: {
    flex: 1,
    backgroundColor: "rgba(11, 23, 35, 0.45)",
    padding: 20,
    justifyContent: "center",
    gap: 10,
  },
  title: {
    fontSize: 42,
    fontWeight: "800",
    color: "#ffffff",
    textAlign: "center",
  },
  subtitle: {
    fontSize: 18,
    color: "#f3f5fb",
    marginBottom: 12,
    textAlign: "center",
  },
  card: {
    backgroundColor: "rgba(255, 255, 255, 0.95)",
    borderRadius: 24,
    padding: 16,
    gap: 10,
  },
  input: {
    backgroundColor: "#f4f6fb",
    borderWidth: 1,
    borderColor: "#d3d8e6",
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 12,
    fontSize: 16,
    color: "#10131c",
  },
  primaryButton: {
    backgroundColor: "#39b54a",
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: "center",
    marginTop: 4,
  },
  primaryButtonText: {
    color: "#ffffff",
    fontSize: 19,
    fontWeight: "700",
  },
  outlineButton: {
    borderWidth: 1,
    borderColor: "#ced5e5",
    borderRadius: 12,
    paddingVertical: 13,
    alignItems: "center",
    backgroundColor: "#ffffff",
  },
  outlineButtonText: {
    color: "#2b2f3a",
    fontSize: 15,
    fontWeight: "600",
  },
  hint: {
    fontSize: 13,
    color: "#f8f9ff",
    marginTop: 8,
    textAlign: "center",
  },
});
