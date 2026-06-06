import AsyncStorage from "@react-native-async-storage/async-storage";
import { LinearGradient } from "expo-linear-gradient";
import React, { useRef, useState } from "react";
import {
  FlatList,
  Image,
  KeyboardAvoidingView,
  Platform,
  SafeAreaView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import BackButton from "../../components/BackButton";

type Message = {
  id: string;
  text: string;
  sender: "user" | "ai";
  time: string;
};

const initialMessages: Message[] = [
  {
    id: "1",
    text: "مرحبًا 👋\nأنا أنيس، هنا لأستمع إليك ودعمك. يمكنك التحدث معي عن أي شيء يشغل بالك، وسأحاول مساعدتك بأفضل طريقة ممكنة 💜",
    sender: "ai",
    time: "10:00",
  },
];

const AI_BASE_URL = "https://ehki-ai.onrender.com";

async function sendMessageToAI(message: string) {
  const patientId = await AsyncStorage.getItem("patientId");

  const response = await fetch(`${AI_BASE_URL}/chat`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      user_id: patientId || "0",
      text: message,
    }),
  });

  const data = await response.json();
  console.log("AI RESPONSE:", data);

  if (!response.ok) {
    throw new Error(`Server error: ${response.status}`);
  }

  return data.reply;
}

export default function AiChatScreen() {
  const [messages, setMessages] = useState<Message[]>(initialMessages);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const flatListRef = useRef<FlatList>(null);

  const getCurrentTime = () => {
    const now = new Date();
    return now.toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const handleSend = async () => {
    const trimmed = input.trim();
    if (!trimmed || loading) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text: trimmed,
      sender: "user",
      time: getCurrentTime(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setLoading(true);
    setIsTyping(true);

    try {
      const aiReply = await sendMessageToAI(trimmed);

      const aiMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: aiReply || "أنا هنا معك. حاول تكتب لي ما تشعر به بشكل أبسط.",
        sender: "ai",
        time: getCurrentTime(),
      };

      setMessages((prev) => [...prev, aiMessage]);
    } catch (error) {
      const errorMessage: Message = {
        id: (Date.now() + 2).toString(),
        text: "حدث خطأ أثناء الاتصال بأنيس. حاول مرة أخرى.",
        sender: "ai",
        time: getCurrentTime(),
      };

      setMessages((prev) => [...prev, errorMessage]);
      console.log("AI Chat Error:", error);
    } finally {
      setIsTyping(false);
      setLoading(false);

      setTimeout(() => {
        flatListRef.current?.scrollToEnd({ animated: true });
      }, 120);
    }
  };

  const renderMessage = ({ item }: { item: Message }) => {
    const isUser = item.sender === "user";

    return (
      <View style={[styles.messageRow, isUser ? styles.userRow : styles.aiRow]}>
        {!isUser && (
          <Image
            source={require("../../assets/images/anis-avatar.png")}
            style={styles.messageAvatar}
          />
        )}

        <LinearGradient
          colors={
            isUser
              ? ["#7C3AED", "#A855F7"]
              : ["rgba(30,41,59,0.98)", "rgba(49,46,129,0.95)"]
          }
          style={[
            styles.messageBubble,
            isUser ? styles.userBubble : styles.aiBubble,
          ]}
        >
          <Text style={styles.messageText}>{item.text}</Text>

          <Text
            style={[styles.timeText, isUser ? styles.userTime : styles.aiTime]}
          >
            {item.time}
          </Text>
        </LinearGradient>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <BackButton />
      <KeyboardAvoidingView
        style={styles.keyboard}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <View style={styles.container}>
          <LinearGradient
            colors={["#11124A", "#111827", "#070B1A"]}
            style={styles.header}
          >
            <View style={styles.topLine}>
              <TouchableOpacity style={styles.iconButton}>
                <Text style={styles.iconText}>‹</Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.iconButton}>
                <Text style={styles.iconText}>⋯</Text>
              </TouchableOpacity>
            </View>

            <View style={styles.headerContent}>
              <View style={styles.headerAvatarGlow}>
                <Image
                  source={require("../../assets/images/anis-avatar.png")}
                  style={styles.headerAvatar}
                />
              </View>

              <View style={styles.headerTextContainer}>
                <Text style={styles.headerTitle}>أنيس 💜</Text>
                <Text style={styles.headerSubtitle}>
                  مساعدك الذكي في رحلتك لفهم نفسك
                </Text>
              </View>
            </View>
          </LinearGradient>

          <View style={styles.todayBadge}>
            <Text style={styles.todayText}>اليوم</Text>
          </View>

          <FlatList
            ref={flatListRef}
            data={messages}
            keyExtractor={(item) => item.id}
            renderItem={renderMessage}
            contentContainerStyle={styles.messagesContainer}
            showsVerticalScrollIndicator={false}
            onContentSizeChange={() =>
              flatListRef.current?.scrollToEnd({ animated: true })
            }
          />

          {isTyping && (
            <View style={[styles.messageRow, styles.aiRow, styles.typingRow]}>
              <Image
                source={require("../../assets/images/anis-avatar.png")}
                style={styles.messageAvatar}
              />

              <LinearGradient
                colors={["rgba(30,41,59,0.98)", "rgba(49,46,129,0.95)"]}
                style={[styles.messageBubble, styles.typingBubble]}
              >
                <Text style={styles.typingText}>أنيس يكتب...</Text>
                <Text style={styles.typingDots}>● ● ●</Text>
              </LinearGradient>
            </View>
          )}

          <View style={styles.inputArea}>
            <View style={styles.inputWrapper}>
              <TextInput
                style={styles.input}
                placeholder="اكتب رسالتك هنا..."
                placeholderTextColor="#8B93B5"
                value={input}
                onChangeText={setInput}
                multiline
                textAlign="right"
                editable={!loading}
              />

              <TouchableOpacity
                style={[
                  styles.sendButton,
                  loading && styles.sendButtonDisabled,
                ]}
                onPress={handleSend}
                disabled={loading}
              >
                <LinearGradient
                  colors={["#7C3AED", "#60A5FA"]}
                  style={styles.sendGradient}
                >
                  <Text style={styles.sendIcon}>{loading ? "…" : "➤"}</Text>
                </LinearGradient>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#050816",
  },
  keyboard: {
    flex: 1,
  },
  container: {
    flex: 1,
    backgroundColor: "#050816",
  },
  header: {
    paddingHorizontal: 18,
    paddingTop: 12,
    paddingBottom: 22,
    borderBottomLeftRadius: 34,
    borderBottomRightRadius: 34,
    overflow: "hidden",
  },
  topLine: {
    flexDirection: "row-reverse",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 8,
  },
  iconButton: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: "rgba(255,255,255,0.08)",
    alignItems: "center",
    justifyContent: "center",
  },
  iconText: {
    color: "#FFFFFF",
    fontSize: 30,
    fontWeight: "700",
    lineHeight: 32,
  },
  headerContent: {
    flexDirection: "row-reverse",
    alignItems: "center",
  },
  headerAvatarGlow: {
    width: 76,
    height: 76,
    borderRadius: 38,
    backgroundColor: "rgba(124,58,237,0.35)",
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 2,
    borderColor: "rgba(167,139,250,0.9)",
    marginLeft: 14,
  },
  headerAvatar: {
    width: 66,
    height: 66,
    borderRadius: 33,
  },
  headerTextContainer: {
    flex: 1,
    alignItems: "flex-end",
  },
  headerTitle: {
    color: "#FFFFFF",
    fontSize: 29,
    fontWeight: "900",
  },
  headerSubtitle: {
    color: "#E0E7FF",
    fontSize: 15,
    marginTop: 6,
    textAlign: "right",
    lineHeight: 23,
  },

  secureCard: {
    marginTop: 18,
    backgroundColor: "rgba(255,255,255,0.08)",
    borderRadius: 22,
    paddingVertical: 14,
    paddingHorizontal: 16,
    flexDirection: "row-reverse",
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.10)",
  },
  secureIcon: {
    fontSize: 18,
    marginRight: 8,
  },
  secureText: {
    color: "#EDE9FE",
    fontSize: 15,
    fontWeight: "700",
  },
  todayBadge: {
    alignSelf: "center",
    marginTop: 14,
    backgroundColor: "rgba(255,255,255,0.08)",
    borderRadius: 999,
    paddingVertical: 7,
    paddingHorizontal: 22,
  },
  todayText: {
    color: "#A5B4FC",
    fontSize: 13,
    fontWeight: "800",
  },
  messagesContainer: {
    paddingHorizontal: 16,
    paddingTop: 18,
    paddingBottom: 18,
  },
  messageRow: {
    marginBottom: 16,
    flexDirection: "row",
    alignItems: "flex-end",
  },
  userRow: {
    justifyContent: "flex-start",
  },
  aiRow: {
    justifyContent: "flex-end",
  },
  messageAvatar: {
    width: 34,
    height: 34,
    borderRadius: 17,
    marginLeft: 8,
    borderWidth: 1,
    borderColor: "#7C3AED",
  },
  messageBubble: {
    maxWidth: "78%",
    paddingHorizontal: 16,
    paddingVertical: 13,
    borderRadius: 24,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.08)",
  },
  userBubble: {
    borderBottomLeftRadius: 8,
  },
  aiBubble: {
    borderBottomRightRadius: 8,
  },
  messageText: {
    color: "#FFFFFF",
    fontSize: 16,
    lineHeight: 27,
    textAlign: "right",
  },
  timeText: {
    fontSize: 11,
    marginTop: 9,
    textAlign: "left",
  },
  userTime: {
    color: "#E9D5FF",
  },
  aiTime: {
    color: "#CBD5E1",
  },
  typingRow: {
    paddingHorizontal: 16,
    marginBottom: 8,
  },
  typingBubble: {
    borderBottomRightRadius: 8,
    minWidth: 160,
  },
  typingText: {
    color: "#CBD5E1",
    fontSize: 14,
    textAlign: "right",
    fontWeight: "700",
  },
  typingDots: {
    color: "#A78BFA",
    fontSize: 15,
    marginTop: 5,
    letterSpacing: 4,
    textAlign: "center",
  },
  inputArea: {
    paddingHorizontal: 14,
    paddingTop: 10,
    paddingBottom: 14,
    backgroundColor: "#050816",
  },
  inputWrapper: {
    flexDirection: "row-reverse",
    alignItems: "flex-end",
    backgroundColor: "rgba(15,23,42,0.96)",
    borderRadius: 30,
    borderWidth: 1,
    borderColor: "rgba(99,102,241,0.45)",
    padding: 8,
  },
  input: {
    flex: 1,
    minHeight: 46,
    maxHeight: 115,
    color: "#FFFFFF",
    paddingHorizontal: 14,
    paddingVertical: 11,
    fontSize: 15,
    textAlign: "right",
  },
  sendButton: {
    width: 48,
    height: 48,
    borderRadius: 24,
    overflow: "hidden",
    marginRight: 8,
  },
  sendButtonDisabled: {
    opacity: 0.55,
  },
  sendGradient: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  sendIcon: {
    color: "#FFFFFF",
    fontSize: 22,
    fontWeight: "900",
    transform: [{ rotate: "180deg" }],
  },
});
