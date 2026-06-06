import AsyncStorage from "@react-native-async-storage/async-storage";
import { router } from "expo-router";
import { useEffect } from "react";
import { ActivityIndicator, View } from "react-native";

import API_BASE_URL from "@/services/apiService";

export default function LoginCheckScreen() {
  useEffect(() => {
    checkPatientDevice();
  }, []);

  const getAppUuid = async () => {
    let appUuid = await AsyncStorage.getItem("appUuid");

    if (!appUuid) {
      appUuid = `${Date.now()}-${Math.random().toString(36).substring(2, 15)}`;

      await AsyncStorage.setItem("appUuid", appUuid);
    }

    return appUuid;
  };

  const checkPatientDevice = async () => {
    try {
      const appUuid = await getAppUuid();

      console.log("CHECK DEVICE UUID:", appUuid);

      const response = await fetch(`${API_BASE_URL}/Patient/check-device`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "ngrok-skip-browser-warning": "true",
        },
        body: JSON.stringify({
          appUuid,
        }),
      });

      const data = await response.json();

      console.log("CHECK DEVICE RESPONSE:", data);

      if (!data.exists) {
        router.replace("/patient/guest-setup" as any);
        return;
      }

      router.replace("/patient-login" as any);
    } catch (error) {
      console.log("LOGIN CHECK ERROR:", error);
      router.replace("/welcome" as any);
    }
  };

  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <ActivityIndicator size="large" color="#7C3AED" />
    </View>
  );
}
