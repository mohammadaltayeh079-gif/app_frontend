import { avatars } from "@/constants/avatars";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useFocusEffect } from "expo-router";
import { useCallback, useState } from "react";
import {
  ActivityIndicator,
  Image,
  SafeAreaView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import BackButton from "../../components/BackButton";

export default function ProfileScreen() {
  const [nickname, setNickname] = useState("مستخدم");
  const [avatarId, setAvatarId] = useState("");
  const [loading, setLoading] = useState(true);

  useFocusEffect(
    useCallback(() => {
      const loadPatient = async () => {
        try {
          setLoading(true);

          const storedNickname = await AsyncStorage.getItem("patientNickname");
          const storedAvatarId = await AsyncStorage.getItem("patientAvatarId");

          console.log("PROFILE NICKNAME:", storedNickname);
          console.log("PROFILE AVATAR ID:", storedAvatarId);

          setNickname(storedNickname || "مستخدم");
          setAvatarId(storedAvatarId || "");
        } catch (error) {
          console.log("PROFILE ERROR:", error);
        } finally {
          setLoading(false);
        }
      };

      loadPatient();
    }, []),
  );

  const selectedAvatar = avatars.find((item) => item.id === Number(avatarId));

  if (loading) {
    return (
      <SafeAreaView style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#7C3AED" />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <BackButton />
      <View style={styles.bgCircleOne} />
      <View style={styles.bgCircleTwo} />

      <View style={styles.card}>
        <View style={styles.avatarOuter}>
          {selectedAvatar ? (
            <Image source={selectedAvatar.source} style={styles.avatar} />
          ) : (
            <Text style={styles.emptyAvatarText}>👤</Text>
          )}
        </View>

        <Text style={styles.title}>الملف الشخصي</Text>

        <Text style={styles.nickname}>{nickname}</Text>

        <Text style={styles.subtitle}>هذه هويتك الآمنة داخل التطبيق</Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8FAFC",
    justifyContent: "center",
    padding: 22,
  },

  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#F8FAFC",
  },

  bgCircleOne: {
    position: "absolute",
    top: 80,
    right: -50,
    width: 180,
    height: 180,
    borderRadius: 90,
    backgroundColor: "#EDE9FE",
  },

  bgCircleTwo: {
    position: "absolute",
    bottom: 90,
    left: -60,
    width: 220,
    height: 220,
    borderRadius: 110,
    backgroundColor: "#F3E8FF",
  },

  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 32,
    paddingVertical: 34,
    paddingHorizontal: 22,
    borderWidth: 1,
    borderColor: "#E9D5FF",
    alignItems: "center",
    shadowColor: "#7C3AED",
    shadowOpacity: 0.12,
    shadowRadius: 22,
    shadowOffset: { width: 0, height: 10 },
    elevation: 8,
  },

  avatarOuter: {
    width: 132,
    height: 132,
    borderRadius: 66,
    backgroundColor: "#F3E8FF",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 20,
    borderWidth: 3,
    borderColor: "#7C3AED",
    overflow: "hidden",
  },

  avatar: {
    width: "100%",
    height: "100%",
    resizeMode: "cover",
  },

  emptyAvatarText: {
    fontSize: 46,
  },

  title: {
    fontSize: 26,
    fontWeight: "900",
    color: "#2E1065",
    marginBottom: 12,
  },

  nickname: {
    fontSize: 24,
    fontWeight: "900",
    color: "#7C3AED",
    marginBottom: 10,
    textAlign: "center",
  },

  subtitle: {
    fontSize: 15,
    color: "#64748B",
    textAlign: "center",
  },
});
