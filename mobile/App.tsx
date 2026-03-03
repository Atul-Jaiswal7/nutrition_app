import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import CaptureScreen from "./src/screens/CaptureScreen";
import ConfirmMealScreen from "./src/screens/ConfirmMealScreen";
import DashboardScreen from "./src/screens/DashboardScreen";
import HistoryScreen from "./src/screens/HistoryScreen";
import LoginScreen from "./src/screens/login";
import ManualAddScreen from "./src/screens/ManualAddScreen";
import ProfileScreen from "./src/screens/ProfileScreen";
import ProgressScreen from "./src/screens/ProgressScreen";
import ActivityScreen from "./src/screens/signup/activity";
import DietScreen from "./src/screens/signup/deit";
import DesiredWeightScreen from "./src/screens/signup/desired_weight";
import DobScreen from "./src/screens/signup/dob";
import GenderScreen from "./src/screens/signup/gender";
import GoalScreen from "./src/screens/signup/goal";
import HeightWeightScreen from "./src/screens/signup/height_weight";
import NameScreen from "./src/screens/signup/name";
import TimeReachScreen from "./src/screens/signup/time_reach";
import type { AuthProvider } from "./src/store/authStore";
import type { AnalyzeResult } from "./src/services/api";

export type RootStackParamList = {
  Login: undefined;
  Name:
    | {
        prefillName?: string;
        prefillEmail?: string;
        authProvider?: AuthProvider;
      }
    | undefined;
  Gender: undefined;
  Activity: undefined;
  Dob: undefined;
  HeightWeight: undefined;
  Goal: undefined;
  DesiredWeight: undefined;
  TimeReach: undefined;
  Diet: undefined;
  Dashboard: undefined;
  Capture: undefined;
  ConfirmMeal: { analysis: AnalyzeResult; imageUri: string };
  History: undefined;
  ManualAdd: undefined;
  Progress: undefined;
  Profile: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Login">
        <Stack.Screen name="Login" component={LoginScreen} options={{ headerShown: false }} />
        <Stack.Screen name="Name" component={NameScreen} options={{ headerShown: false }} />
        <Stack.Screen name="Gender" component={GenderScreen} options={{ headerShown: false }} />
        <Stack.Screen name="Activity" component={ActivityScreen} options={{ headerShown: false }} />
        <Stack.Screen name="Dob" component={DobScreen} options={{ headerShown: false }} />
        <Stack.Screen name="HeightWeight" component={HeightWeightScreen} options={{ headerShown: false }} />
        <Stack.Screen name="Goal" component={GoalScreen} options={{ headerShown: false }} />
        <Stack.Screen name="DesiredWeight" component={DesiredWeightScreen} options={{ headerShown: false }} />
        <Stack.Screen name="TimeReach" component={TimeReachScreen} options={{ headerShown: false }} />
        <Stack.Screen name="Diet" component={DietScreen} options={{ headerShown: false }} />
        <Stack.Screen name="Dashboard" component={DashboardScreen} options={{ headerShown: false }} />
        <Stack.Screen name="Capture" component={CaptureScreen} options={{ headerShown: false }} />
        <Stack.Screen name="ConfirmMeal" component={ConfirmMealScreen} options={{ headerShown: false }} />
        <Stack.Screen name="History" component={HistoryScreen} options={{ headerShown: false }} />
        <Stack.Screen name="ManualAdd" component={ManualAddScreen} options={{ headerShown: false }} />
        <Stack.Screen name="Progress" component={ProgressScreen} options={{ headerShown: false }} />
        <Stack.Screen name="Profile" component={ProfileScreen} options={{ headerShown: false }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
