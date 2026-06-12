import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function StartOptionScreen() {
  return (
    <LinearGradient
      colors={["#FFFFFF", "#F8F3FF", "#F1E8FF"]}
      style={styles.container}
    >
      <View style={styles.topCircle} />
      <View style={styles.sideCircle} />

      <View style={styles.dotsTop}>
        {Array.from({ length: 12 }).map((_, index) => (
          <View key={index} style={styles.dot} />
        ))}
      </View>

      <Image
        source={require("../assets/images/ahki-logo.png")}
        style={styles.logo}
        resizeMode="contain"
      />

      <Text style={styles.title}>كيف ترغب بالمتابعة؟</Text>

      <View style={styles.dividerContainer}>
        <View style={styles.line} />
        <Text style={styles.heart}>♥</Text>
        <View style={styles.line} />
      </View>

      <Text style={styles.subtitle}>اختر المسار المناسب لك داخل منصة احكِ</Text>

      <View style={styles.optionsWrapper}>
        <TouchableOpacity
          style={styles.optionCard}
          onPress={() => router.push("/doctor/login" as any)}
          activeOpacity={0.9}
        >
          <View style={styles.cardDecor} />

          <View style={styles.iconBoxPrimary}>
            <Text style={styles.icon}>🩺</Text>
          </View>

          <View style={styles.optionTextBox}>
            <Text style={styles.optionTitle}>أنا معالج نفسي</Text>
            <View style={styles.smallLine} />
            <Text style={styles.optionText}>
              إدارة الجلسات، المرضى، والخطط العلاجية
            </Text>
          </View>

          <View style={styles.arrowCircle}>
            <Text style={styles.arrow}>›</Text>
          </View>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.optionCard}
          onPress={() => router.push("/patient/login-check" as any)}
          activeOpacity={0.9}
        >
          <View style={styles.cardDecor} />

          <View style={styles.iconBoxSecondary}>
            <Text style={styles.icon}>👤</Text>
          </View>

          <View style={styles.optionTextBox}>
            <Text style={styles.optionTitle}>أبحث عن دعم نفسي</Text>
            <View style={styles.smallLine} />
            <Text style={styles.optionText}>
              الوصول للمختصين والمحتوى العلاجي الآمن
            </Text>
          </View>

          <View style={styles.arrowCircle}>
            <Text style={styles.arrow}>›</Text>
          </View>
        </TouchableOpacity>
      </View>

      <View style={styles.dotsBottom}>
        {Array.from({ length: 12 }).map((_, index) => (
          <View key={index} style={styles.dot} />
        ))}
      </View>

      <View style={styles.waveOne} />
      <View style={styles.waveTwo} />
      <View style={styles.waveThree} />
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 24,
    alignItems: "center",
    justifyContent: "center",
    overflow: "hidden",
  },

  topCircle: {
    position: "absolute",
    top: -85,
    right: -75,
    width: 230,
    height: 230,
    borderRadius: 115,
    backgroundColor: "#E6D8FF",
    opacity: 0.75,
  },

  sideCircle: {
    position: "absolute",
    top: 250,
    left: -65,
    width: 130,
    height: 130,
    borderRadius: 65,
    backgroundColor: "#F0E6FF",
    opacity: 0.9,
  },

  dotsTop: {
    position: "absolute",
    top: 64,
    left: 34,
    width: 80,
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
  },

  dotsBottom: {
    position: "absolute",
    bottom: 130,
    right: 36,
    width: 80,
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
    zIndex: 2,
  },

  dot: {
    width: 5,
    height: 5,
    borderRadius: 3,
    backgroundColor: "#B99AED",
  },

  logo: {
    width: 300,
    height: 220,
    marginTop: 85,
    marginBottom: 8,
    zIndex: 5,
  },

  title: {
    fontSize: 32,
    fontWeight: "900",
    color: "#2D0B64",
    textAlign: "center",
    marginBottom: 12,
    zIndex: 5,
  },

  dividerContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    marginBottom: 18,
    zIndex: 5,
  },

  line: {
    width: 58,
    height: 1.5,
    backgroundColor: "#CDBCF5",
  },

  heart: {
    color: "#9B7AE5",
    fontSize: 18,
  },

  subtitle: {
    fontSize: 17,
    color: "#1A1A1A",
    textAlign: "center",
    lineHeight: 27,
    marginBottom: 30,
    zIndex: 5,
  },

  optionsWrapper: {
    width: "100%",
    gap: 18,
    zIndex: 5,
  },

  optionCard: {
    width: "100%",
    minHeight: 100,
    backgroundColor: "rgba(255,255,255,0.94)",
    borderRadius: 28,
    padding: 8,
    flexDirection: "row-reverse",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#EFE3FF",
    shadowColor: "#7C3AED",
    shadowOpacity: 0.12,
    shadowRadius: 18,
    shadowOffset: { width: 0, height: 10 },
    elevation: 8,
    overflow: "hidden",
  },

  cardDecor: {
    position: "absolute",
    top: -30,
    right: -30,
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: "#EAD8FF",
    opacity: 0.75,
  },

  iconBoxPrimary: {
    width: 68,
    height: 68,
    borderRadius: 24,
    backgroundColor: "#9B7AE5",
    alignItems: "center",
    justifyContent: "center",
    marginLeft: 16,
  },

  iconBoxSecondary: {
    width: 68,
    height: 68,
    borderRadius: 24,
    backgroundColor: "#F0E6FF",
    alignItems: "center",
    justifyContent: "center",
    marginLeft: 16,
  },

  icon: {
    fontSize: 36,
  },

  optionTextBox: {
    flex: 1,
    alignItems: "flex-end",
  },

  optionTitle: {
    fontSize: 23,
    fontWeight: "900",
    color: "#2D0B64",
    textAlign: "right",
    marginBottom: 10,
  },

  smallLine: {
    width: 38,
    height: 2,
    backgroundColor: "#CDBCF5",
    marginBottom: 10,
  },

  optionText: {
    fontSize: 16,
    lineHeight: 27,
    color: "#1A1A1A",
    textAlign: "right",
  },

  arrowCircle: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: "#9B7AE5",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },

  arrow: {
    color: "#FFFFFF",
    fontSize: 34,
    lineHeight: 36,
    fontWeight: "300",
  },

  waveOne: {
    position: "absolute",
    bottom: -95,
    left: -90,
    width: 520,
    height: 220,
    borderTopLeftRadius: 260,
    borderTopRightRadius: 260,
    backgroundColor: "#EADFFF",
    transform: [{ rotate: "8deg" }],
  },

  waveTwo: {
    position: "absolute",
    bottom: -135,
    right: -120,
    width: 560,
    height: 250,
    borderTopLeftRadius: 280,
    borderTopRightRadius: 280,
    backgroundColor: "#D8C2FF",
    opacity: 0.75,
    transform: [{ rotate: "-10deg" }],
  },

  waveThree: {
    position: "absolute",
    bottom: -155,
    left: -40,
    width: 500,
    height: 220,
    borderTopLeftRadius: 250,
    borderTopRightRadius: 250,
    backgroundColor: "#F3EAFE",
    opacity: 0.65,
    transform: [{ rotate: "-4deg" }],
  },
});
