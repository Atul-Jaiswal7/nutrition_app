import React, { useState } from "react";
import { ActivityIndicator, Alert, Image, Pressable, StyleSheet, Text, View } from "react-native";
import * as ImagePicker from "expo-image-picker";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";

import type { RootStackParamList } from "../../App";
import { analyzeFood, checkBackendHealth } from "../services/api";
import AppBottomNav from "./components/AppBottomNav";

type Props = NativeStackScreenProps<RootStackParamList, "Capture">;

export default function CaptureScreen({ navigation }: Props) {
  const [loading, setLoading] = useState(false);
  const [imageUri, setImageUri] = useState<string | null>(null);
  const [message, setMessage] = useState("Pick meal image and run AI scan.");

  async function onPickImage() {
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!permission.granted) {
      Alert.alert("Permission needed", "Gallery access is required to select meal photos.");
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      quality: 0.8,
    });

    if (!result.canceled) {
      setImageUri(result.assets[0].uri);
      setMessage("Image selected. Tap Analyze.");
    }
  }

  async function onTakePhoto() {
    const permission = await ImagePicker.requestCameraPermissionsAsync();
    if (!permission.granted) {
      Alert.alert("Permission needed", "Camera access is required to capture meal photos.");
      return;
    }

    const result = await ImagePicker.launchCameraAsync({
      allowsEditing: true,
      quality: 0.8,
    });

    if (!result.canceled) {
      setImageUri(result.assets[0].uri);
      setMessage("Photo captured. Tap Analyze.");
    }
  }

  async function onAnalyze() {
    if (!imageUri) {
      setMessage("Select an image first.");
      return;
    }

    setLoading(true);
    setMessage("Checking backend...");

    try {
      const healthy = await checkBackendHealth();
      if (!healthy) {
        throw new Error(
          "Backend is not reachable. If using a real phone, set EXPO_PUBLIC_DEV_SERVER_IP to your laptop IP before starting Expo.",
        );
      }

      setMessage("Analyzing with AI...");
      const analysis = await analyzeFood(imageUri);
      navigation.navigate("ConfirmMeal", { analysis, imageUri });
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Analysis failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <View style={styles.screen}>
      <View style={styles.container}>
        <Text style={styles.title}>Scan Food</Text>
        <Text style={styles.subtitle}>{message}</Text>

        <Pressable style={styles.buttonOutline} onPress={onPickImage}>
          <Text style={styles.buttonOutlineText}>Choose From Gallery</Text>
        </Pressable>
        <Pressable style={styles.buttonOutline} onPress={onTakePhoto}>
          <Text style={styles.buttonOutlineText}>Take Photo</Text>
        </Pressable>

        <View style={styles.previewWrap}>
          {imageUri ? <Image source={{ uri: imageUri }} style={styles.preview} /> : <Text style={styles.placeholder}>No image selected</Text>}
        </View>

        {loading ? (
          <ActivityIndicator size="large" color="#39b54a" />
        ) : (
          <Pressable style={styles.buttonPrimary} onPress={onAnalyze}>
            <Text style={styles.buttonPrimaryText}>Analyze Meal</Text>
          </Pressable>
        )}
      </View>

      <AppBottomNav active="Capture" navigation={navigation} />
    </View>
  );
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
    gap: 12,
  },
  title: {
    fontSize: 36 / 2,
    fontWeight: "800",
    color: "#14362a",
    marginTop: 8,
  },
  subtitle: {
    color: "#586a63",
    fontSize: 13,
  },
  previewWrap: {
    flex: 1,
    borderRadius: 22,
    backgroundColor: "#ffffff",
    borderWidth: 1,
    borderColor: "#d6dfd8",
    overflow: "hidden",
    alignItems: "center",
    justifyContent: "center",
    minHeight: 240,
  },
  preview: {
    width: "100%",
    height: "100%",
  },
  placeholder: {
    color: "#8a9490",
  },
  buttonPrimary: {
    height: 48,
    borderRadius: 12,
    backgroundColor: "#39b54a",
    alignItems: "center",
    justifyContent: "center",
  },
  buttonPrimaryText: {
    color: "#ffffff",
    fontWeight: "700",
    fontSize: 16,
  },
  buttonOutline: {
    height: 48,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#39b54a",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#ffffff",
  },
  buttonOutlineText: {
    color: "#2c4338",
    fontWeight: "700",
    fontSize: 15,
  },
});
