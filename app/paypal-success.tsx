import { router } from "expo-router";
import { useEffect } from "react";
import { ActivityIndicator, View } from "react-native";

export default function PaypalSuccessScreen() {
  useEffect(() => {
    router.replace("/patient/home" as any);
  }, []);

  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      <ActivityIndicator size="large" color="#7C3AED" />
    </View>
  );
}
