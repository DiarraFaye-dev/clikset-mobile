import "../global.css";

import { useEffect } from "react";
import { Nunito_700Bold, useFonts } from "@expo-google-fonts/nunito";
import * as ImagePicker from "expo-image-picker";
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { InstallPrompt } from "../components/InstallPrompt";
import { addVehicleFromPhoto } from "../constants/vehicles";

export default function RootLayout() {
  const [fontsLoaded] = useFonts({ Nunito_700Bold });

  useEffect(() => {
    // Android can kill MainActivity while the camera/gallery picker is open,
    // which restarts the JS context before onPress's await ever resolves.
    // Recover whatever was picked so it isn't silently lost.
    ImagePicker.getPendingResultAsync()
      .then((result) => {
        if (result && "canceled" in result && !result.canceled && result.assets?.[0]?.uri) {
          addVehicleFromPhoto(result.assets[0].uri);
        }
      })
      .catch(() => {});
  }, []);

  if (!fontsLoaded) return null;

  return (
    <SafeAreaProvider>
      <StatusBar style="light" />
      <Stack screenOptions={{ headerShown: false }} />
      <InstallPrompt />
    </SafeAreaProvider>
  );
}
