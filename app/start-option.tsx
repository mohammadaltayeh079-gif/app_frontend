import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function StartOptionScreen() {
  return (
    <View style={styles.container}>
      <View style={styles.bgShapeOne} />
      <View style={styles.bgShapeTwo} />
      <View style={styles.bgShapeThree} />

      <View style={styles.card}>
        <View style={styles.topAccent} />

        <View style={styles.logoArea}>
          <View style={styles.logoGlow} />
          <View style={styles.logoWrapper}>
            <Image
              source={require("../assets/images/logo.png")}
              style={styles.logo}
            />
          </View>
        </View>

        <Text style={styles.badge}>بداية رحلتك</Text>

        <Text style={styles.title}>اختر طريقة البدء</Text>

        <Text style={styles.subtitle}>
          يمكنك المتابعة كمعالج نفسي أو كمستخدم داخل التطبيق
        </Text>

        <TouchableOpacity
          style={[styles.optionCard, styles.primaryCard]}
          onPress={() => router.push("/doctor/login" as any)}
          activeOpacity={0.9}
        >
          <LinearGradient
            colors={["#8B5CF6", "#7C3AED", "#6D28D9"]}
            start={{ x: 0, y: 0 }}
            end={{ x: 0, y: 1 }}
            style={styles.primaryCardGradient}
          >
            <View style={styles.optionHeader}>
              <View style={styles.iconCirclePrimary}>
                <Text style={styles.optionIcon}>🩺</Text>
              </View>

              <View style={styles.optionTextBox}>
                <Text style={styles.primaryTitle}>ابدأ كمعالج نفسي</Text>
                <Text style={styles.primaryText}>
                  الانتقال إلى صفحة تسجيل الدخول الخاصة بالمعالج
                </Text>
              </View>
            </View>
          </LinearGradient>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.optionCard, styles.secondaryCard]}
          onPress={() => router.push("/patient/login-check" as any)}
          activeOpacity={0.9}
        >
          <View style={styles.optionHeader}>
            <View style={styles.iconCircleSecondary}>
              <Text style={styles.optionIcon}>👤</Text>
            </View>

            <View style={styles.optionTextBox}>
              <Text style={styles.cardTitle}>أبحث عن دعم نفسي</Text>
              <Text style={styles.cardText}>
                تواصل مع المختصين واستفد من الخدمات العلاجية
              </Text>
            </View>
          </View>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    justifyContent: "center",
    paddingHorizontal: 22,
  },

  bgShapeOne: {
    position: "absolute",
    top: 70,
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
    left: -50,
    width: 220,
    height: 220,
    borderRadius: 110,
    backgroundColor: "#F4EAFF",
    opacity: 1,
  },

  bgShapeThree: {
    position: "absolute",
    top: 250,
    left: 40,
    width: 90,
    height: 90,
    borderRadius: 45,
    backgroundColor: "#F3E8FF",
    opacity: 0.8,
  },

  card: {
    backgroundColor: "rgba(255,255,255,0.94)",
    borderRadius: 34,
    paddingHorizontal: 22,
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

  logoArea: {
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 16,
  },

  logoGlow: {
    position: "absolute",
    width: 118,
    height: 118,
    borderRadius: 59,
    backgroundColor: "#EFDFFF",
    opacity: 0.8,
  },

  logoWrapper: {
    width: 92,
    height: 92,
    borderRadius: 28,
    backgroundColor: "#FFFFFF",
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: "#EADCFB",
    shadowColor: "#A855F7",
    shadowOpacity: 0.12,
    shadowRadius: 18,
    shadowOffset: { width: 0, height: 8 },
    elevation: 8,
  },

  logo: {
    width: 58,
    height: 58,
    resizeMode: "contain",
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
    fontSize: 16,
    color: "#6B5A8E",
    textAlign: "center",
    marginBottom: 28,
    lineHeight: 25,
    paddingHorizontal: 6,
  },

  optionCard: {
    borderRadius: 24,
    marginBottom: 14,
    overflow: "hidden",
  },

  primaryCard: {
    shadowColor: "#7C3AED",
    shadowOpacity: 0.18,
    shadowRadius: 14,
    shadowOffset: { width: 0, height: 8 },
    elevation: 6,
  },

  primaryCardGradient: {
    borderRadius: 24,
    padding: 18,
  },

  secondaryCard: {
    backgroundColor: "#FFFFFF",
    borderColor: "#E9DDFC",
    borderWidth: 1,
    padding: 18,
  },

  optionHeader: {
    flexDirection: "row-reverse",
    alignItems: "center",
  },

  optionTextBox: {
    flex: 1,
    alignItems: "flex-end",
  },

  iconCirclePrimary: {
    width: 52,
    height: 52,
    borderRadius: 18,
    backgroundColor: "rgba(255,255,255,0.18)",
    alignItems: "center",
    justifyContent: "center",
    marginLeft: 14,
  },

  iconCircleSecondary: {
    width: 52,
    height: 52,
    borderRadius: 18,
    backgroundColor: "#F6EEFF",
    alignItems: "center",
    justifyContent: "center",
    marginLeft: 14,
  },

  optionIcon: {
    fontSize: 22,
  },

  primaryTitle: {
    color: "#FFFFFF",
    fontSize: 20,
    fontWeight: "800",
    marginBottom: 6,
    textAlign: "right",
  },

  primaryText: {
    color: "#F5EEFF",
    fontSize: 14,
    lineHeight: 23,
    textAlign: "right",
  },

  cardTitle: {
    color: "#1F1147",
    fontSize: 20,
    fontWeight: "800",
    marginBottom: 6,
    textAlign: "right",
  },

  cardText: {
    color: "#6B7280",
    fontSize: 14,
    lineHeight: 23,
    textAlign: "right",
  },
});