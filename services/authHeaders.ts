import AsyncStorage from "@react-native-async-storage/async-storage";

export const getAuthHeaders = async (isJson: boolean = true) => {
  const token = await AsyncStorage.getItem("doctorToken");

  console.log("USED DOCTOR TOKEN:", token);

  return {
    ...(isJson ? { "Content-Type": "application/json" } : {}),
    Authorization: `Bearer ${token}`,
    "ngrok-skip-browser-warning": "true",
  };
};
