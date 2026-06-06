import { router } from "expo-router";
import {
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import BackButton from "../../components/BackButton";

import { avatars } from "../../constants/avatars";

export default function MoreAvatarsScreen() {
  const handleSelectAvatar = (avatarId: number) => {
    router.replace({
      pathname: "/patient/guest-setup" as any,
      params: {
        selectedAvatarId: avatarId.toString(),
      },
    });
  };

  return (
    <ScrollView
      contentContainerStyle={styles.container}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.bgShapeOne} />
      <View style={styles.bgShapeTwo} />
      <View style={styles.bgShapeThree} />

      <View style={styles.headerBar}>
        <BackButton />
        <TouchableOpacity onPress={() => router.back()} activeOpacity={0.8}>
          <Text style={styles.backText}>↩ العودة</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.card}>
        <View style={styles.topAccent} />

        <View style={styles.headerSection}>
          <Text style={styles.badge}>صورتك الرمزية</Text>
          <Text style={styles.title}>اختيار صورة رمزية</Text>
          <Text style={styles.subtitle}>اختر الصورة التي تناسبك</Text>
        </View>

        <View style={styles.gridCard}>
          <View style={styles.grid}>
            {avatars.map((avatar) => (
              <Pressable
                key={avatar.id}
                style={styles.avatarCard}
                onPress={() => handleSelectAvatar(avatar.id)}
              >
                <Image source={avatar.source} style={styles.avatarImage} />
              </Pressable>
            ))}
          </View>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: "#FFFFFF",
    paddingHorizontal: 22,
    paddingVertical: 28,
    justifyContent: "center",
  },

  bgShapeOne: {
    position: "absolute",
    top: 60,
    right: -40,
    width: 180,
    height: 180,
    borderRadius: 90,
    backgroundColor: "#EBDDFE",
    opacity: 0.9,
  },

  bgShapeTwo: {
    position: "absolute",
    bottom: 100,
    left: -55,
    width: 220,
    height: 220,
    borderRadius: 110,
    backgroundColor: "#F4EAFF",
    opacity: 1,
  },

  bgShapeThree: {
    position: "absolute",
    top: 320,
    left: 38,
    width: 90,
    height: 90,
    borderRadius: 45,
    backgroundColor: "#F3E8FF",
    opacity: 0.8,
  },

  headerBar: {
    position: "absolute",
    top: 18,
    right: 22,
    zIndex: 20,
  },

  backText: {
    fontSize: 14,
    color: "#7C3AED",
    fontWeight: "800",
  },

  card: {
    backgroundColor: "rgba(255,255,255,0.95)",
    borderRadius: 34,
    paddingHorizontal: 20,
    paddingTop: 28,
    paddingBottom: 24,
    borderWidth: 1.2,
    borderColor: "rgba(168, 85, 247, 0.14)",
    shadowColor: "#7C3AED",
    shadowOpacity: 0.12,
    shadowRadius: 24,
    shadowOffset: { width: 0, height: 12 },
    elevation: 10,
    overflow: "hidden",
  },

  topAccent: {
    position: "absolute",
    top: 0,
    right: 0,
    left: 0,
    height: 7,
    backgroundColor: "#7C3AED",
  },

  headerSection: {
    alignItems: "center",
    marginBottom: 22,
  },

  badge: {
    alignSelf: "center",
    backgroundColor: "#F4EAFF",
    color: "#7C3AED",
    fontSize: 13,
    fontWeight: "700",
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 999,
    marginBottom: 14,
    overflow: "hidden",
  },

  title: {
    fontSize: 28,
    fontWeight: "900",
    color: "#2E1065",
    textAlign: "center",
    marginBottom: 10,
  },

  subtitle: {
    fontSize: 15,
    color: "#6B5A8E",
    textAlign: "center",
    lineHeight: 24,
  },

  gridCard: {
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E9DDFC",
    borderRadius: 24,
    padding: 14,
  },

  grid: {
    flexDirection: "row-reverse",
    flexWrap: "wrap",
    justifyContent: "space-between",
    rowGap: 16,
  },

  avatarCard: {
    width: "30%",
    aspectRatio: 1,
    backgroundColor: "#FFFFFF",
    borderRadius: 22,
    borderWidth: 1,
    borderColor: "#E9DDFC",
    alignItems: "center",
    justifyContent: "center",
    padding: 8,
    shadowColor: "#7C3AED",
    shadowOpacity: 0.05,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
    elevation: 2,
  },

  avatarImage: {
    width: "100%",
    height: "100%",
    borderRadius: 18,
    resizeMode: "cover",
  },
});
