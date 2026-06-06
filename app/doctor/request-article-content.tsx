import AsyncStorage from "@react-native-async-storage/async-storage";
import { router, useLocalSearchParams } from "expo-router";
import { useState } from "react";
import {
  Alert,
  Image,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

const API_BASE_URL = "https://consensus-headrest-twelve.ngrok-free.dev/api";

export default function RequestArticleContentScreen() {
  const { articleTitle, intro, imageUri } = useLocalSearchParams<{
    articleTitle?: string;
    intro?: string;
    imageUri?: string;
  }>();

  const [content, setContent] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = () => {
    console.log("BUTTON CLICKED");

    if (!content.trim()) {
      Alert.alert("تنبيه", "يرجى كتابة محتوى المقال");
      return;
    }

    submitArticle();
  };

  const submitArticle = async () => {
    try {
      setLoading(true);

      const token = await AsyncStorage.getItem("doctorToken");

      const formData = new FormData();

      formData.append("Title", String(articleTitle || ""));
      formData.append("ShortIntro", String(intro || ""));
      formData.append("Content", content);

      if (imageUri) {
        const uri = String(imageUri);
        const fileName = uri.split("/").pop() || "article.jpg";
        const fileType = fileName.endsWith(".png") ? "image/png" : "image/jpeg";

        formData.append("Image", {
          uri,
          name: fileName,
          type: fileType,
        } as any);
        console.log("FORM DATA READY");
        console.log("TITLE:", articleTitle);
        console.log("INTRO:", intro);
        console.log("CONTENT:", content);
        console.log("IMAGE URI:", imageUri);
        console.log("SENDING REQUEST...");
      }

      const response = await fetch(`${API_BASE_URL}/DoctorArticleRequest`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
        },
        body: formData,
      });

      if (!response.ok) {
        const errorText = await response.text();

        console.log("ARTICLE ERROR STATUS:", response.status);
        console.log("ARTICLE ERROR BODY:", errorText);

        throw new Error("فشل إرسال المقال");
      }

      Alert.alert("تم", "تم إرسال المقال بنجاح");
      router.replace("/doctor/my-requests");
    } catch (error) {
      console.log(error);
      Alert.alert("خطأ", "فشل إرسال المقال");
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={styles.title}>كتابة المقال</Text>
          <Text style={styles.subtitle}>
            اكتب محتوى المقال بشكل كامل ثم أرسله للمراجعة
          </Text>
        </View>

        <View style={styles.previewCard}>
          <Text style={styles.previewTitle}>{articleTitle}</Text>
          <Text style={styles.previewIntro}>{intro}</Text>

          {!!imageUri && (
            <Image
              source={{ uri: String(imageUri) }}
              style={styles.previewImage}
            />
          )}
        </View>

        <View style={styles.editorContainer}>
          <Text style={styles.label}>محتوى المقال</Text>
          <TextInput
            style={styles.editor}
            placeholder="اكتب المقال هنا..."
            value={content}
            onChangeText={setContent}
            multiline
          />
        </View>

        <TouchableOpacity
          style={[styles.button, loading && { opacity: 0.6 }]}
          activeOpacity={0.9}
          onPress={handleSubmit}
          disabled={loading}
        >
          <Text style={styles.buttonText}>
            {loading ? "جاري الإرسال..." : "إرسال المقال"}
          </Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8FAFC",
    paddingHorizontal: 20,
    paddingTop: 20,
  },

  header: {
    marginBottom: 18,
    alignItems: "flex-end",
  },

  title: {
    fontSize: 26,
    fontWeight: "800",
    color: "#0F172A",
    marginBottom: 6,
    textAlign: "right",
  },

  subtitle: {
    fontSize: 14,
    color: "#64748B",
    textAlign: "right",
    lineHeight: 22,
  },

  previewCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    padding: 16,
    borderWidth: 1,
    borderColor: "#E2E8F0",
    marginBottom: 18,
  },

  previewTitle: {
    fontSize: 20,
    fontWeight: "800",
    color: "#0F172A",
    textAlign: "right",
    marginBottom: 8,
  },

  previewIntro: {
    fontSize: 14,
    color: "#64748B",
    textAlign: "right",
    lineHeight: 24,
    marginBottom: 12,
  },

  previewImage: {
    width: "100%",
    height: 180,
    borderRadius: 16,
  },

  editorContainer: {
    marginBottom: 18,
    alignItems: "flex-end",
  },

  label: {
    fontSize: 14,
    fontWeight: "700",
    color: "#0F172A",
    marginBottom: 8,
  },

  editor: {
    width: "100%",
    minHeight: 350,
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: "#E2E8F0",
    textAlign: "right",
    textAlignVertical: "top",
    fontSize: 15,
    lineHeight: 28,
  },

  button: {
    backgroundColor: "#4F46E5",
    paddingVertical: 16,
    borderRadius: 18,
    alignItems: "center",
    marginTop: 8,
    marginBottom: 30,
  },

  buttonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "800",
  },
});
