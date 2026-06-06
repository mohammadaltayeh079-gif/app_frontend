import API_BASE_URL from "@/services/apiService";
import { useLocalSearchParams } from "expo-router";
import React, { useEffect, useRef, useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

export default function ChatDetailsScreen() {
  const { id, doctorName } = useLocalSearchParams<{
    id?: string;
    doctorName?: string;
  }>();

  const [messageInput, setMessageInput] = useState("");
  const [messages, setMessages] = useState<any[]>([]);
  const [sending, setSending] = useState(false);

  const scrollRef = useRef<ScrollView>(null);

  const roomId = Number(id);

  const loadMessages = async () => {
    try {
      if (!roomId || Number.isNaN(roomId)) {
        console.log("INVALID ROOM ID:", id);
        setMessages([]);
        return;
      }

      const response = await fetch(`${API_BASE_URL}/Chat/${roomId}/messages`, {
        headers: {
          "ngrok-skip-browser-warning": "true",
        },
      });

      if (!response.ok) {
        console.log("GET MESSAGES FAILED:", await response.text());
        setMessages([]);
        return;
      }

      const data = await response.json();

      if (Array.isArray(data)) {
        setMessages(data);
      } else {
        setMessages([]);
      }
    } catch (error) {
      console.log("GET MESSAGES ERROR:", error);
      setMessages([]);
    }
  };

  useEffect(() => {
    if (!roomId || Number.isNaN(roomId)) return;

    loadMessages();

    const interval = setInterval(() => {
      loadMessages();
    }, 2000);

    return () => clearInterval(interval);
  }, [roomId]);

  const handleSendMessage = async () => {
    const trimmed = messageInput.trim();

    if (!trimmed || sending) return;

    try {
      if (!roomId || Number.isNaN(roomId)) {
        console.log("INVALID ROOM ID:", id);
        return;
      }

      setSending(true);

      const response = await fetch(`${API_BASE_URL}/Chat/${roomId}/messages`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "ngrok-skip-browser-warning": "true",
        },
        body: JSON.stringify({
          senderId: 1,
          senderType: "patient",
          messageText: trimmed,
        }),
      });

      if (!response.ok) {
        console.log("SEND MESSAGE FAILED:", await response.text());
        return;
      }

      setMessageInput("");
      await loadMessages();
    } catch (error) {
      console.log("SEND MESSAGE ERROR:", error);
    } finally {
      setSending(false);
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView
        style={styles.safeArea}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <View style={styles.header}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>
              {doctorName?.charAt(0) || "د"}
            </Text>
          </View>

          <View style={styles.headerInfo}>
            <Text style={styles.headerLabel}>محادثة آمنة</Text>
            <Text style={styles.doctorName}>{doctorName || "الدكتور"}</Text>
          </View>
        </View>

        <View style={styles.securityBox}>
          <Text style={styles.securityIcon}>🛡️</Text>

          <View style={styles.securityTextBox}>
            <Text style={styles.securityTitle}>Safe Space</Text>
            <Text style={styles.securityText}>
              تحدث بحرية تامة، كل ما تقوله هنا سري وآمن
            </Text>
          </View>
        </View>

        <ScrollView
          ref={scrollRef}
          style={styles.messagesContainer}
          contentContainerStyle={styles.messagesContent}
          showsVerticalScrollIndicator={false}
          onContentSizeChange={() =>
            scrollRef.current?.scrollToEnd({ animated: true })
          }
        >
          {messages.map((message, index) => {
            const senderType = message.senderType || message.SenderType;
            const messageText =
              message.messageText || message.MessageText || "";
            const messageId = message.messageId || message.MessageId || index;

            const isUser = senderType === "patient";

            return (
              <View
                key={String(messageId)}
                style={[
                  styles.messageBubble,
                  isUser ? styles.userBubble : styles.doctorBubble,
                ]}
              >
                <Text
                  style={[
                    styles.messageText,
                    isUser ? styles.userMessageText : styles.doctorMessageText,
                  ]}
                >
                  {messageText}
                </Text>

                <Text
                  style={[
                    styles.messageTime,
                    isUser ? styles.userTime : styles.doctorTime,
                  ]}
                >
                  {new Date(
                    message.createdAt || message.CreatedAt || Date.now(),
                  ).toLocaleTimeString([], {
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </Text>
              </View>
            );
          })}
        </ScrollView>

        <View style={styles.inputContainer}>
          <TouchableOpacity
            style={[styles.sendButton, sending && styles.sendButtonDisabled]}
            onPress={handleSendMessage}
            disabled={sending}
            activeOpacity={0.9}
          >
            <Text style={styles.sendButtonText}>
              {sending ? "..." : "إرسال"}
            </Text>
          </TouchableOpacity>

          <TextInput
            style={styles.input}
            placeholder="اكتب رسالتك هنا..."
            placeholderTextColor="#9CA3AF"
            value={messageInput}
            onChangeText={setMessageInput}
            textAlign="right"
            multiline
          />
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#080A12",
  },
  header: {
    flexDirection: "row-reverse",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingTop: 18,
    paddingBottom: 18,
    backgroundColor: "#10131B",
    borderBottomWidth: 1,
    borderBottomColor: "#1F2430",
  },
  avatar: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: "#7C3AED",
    justifyContent: "center",
    alignItems: "center",
    marginLeft: 14,
    borderWidth: 1,
    borderColor: "#A855F7",
  },
  avatarText: {
    color: "#FFFFFF",
    fontSize: 21,
    fontWeight: "900",
  },
  headerInfo: {
    flex: 1,
    alignItems: "flex-end",
  },
  headerLabel: {
    color: "#C084FC",
    fontSize: 13,
    fontWeight: "700",
    marginBottom: 5,
  },
  doctorName: {
    color: "#FFFFFF",
    fontSize: 19,
    fontWeight: "900",
  },
  securityBox: {
    flexDirection: "row-reverse",
    alignItems: "center",
    marginHorizontal: 16,
    marginTop: 14,
    marginBottom: 8,
    backgroundColor: "#10131B",
    borderRadius: 22,
    padding: 16,
    borderWidth: 1,
    borderColor: "#1F2430",
  },
  securityIcon: {
    fontSize: 26,
    marginLeft: 12,
  },
  securityTextBox: {
    flex: 1,
    alignItems: "flex-end",
  },
  securityTitle: {
    color: "#C084FC",
    fontSize: 15,
    fontWeight: "900",
    marginBottom: 5,
  },
  securityText: {
    color: "#D1D5DB",
    fontSize: 13,
    lineHeight: 21,
    textAlign: "right",
  },
  messagesContainer: {
    flex: 1,
    paddingHorizontal: 16,
  },
  messagesContent: {
    paddingTop: 12,
    paddingBottom: 20,
  },
  messageBubble: {
    maxWidth: "78%",
    paddingVertical: 12,
    paddingHorizontal: 15,
    borderRadius: 20,
    marginBottom: 12,
    borderWidth: 1,
  },
  userBubble: {
    alignSelf: "flex-start",
    backgroundColor: "#7C3AED",
    borderColor: "#A855F7",
    borderBottomLeftRadius: 7,
  },
  doctorBubble: {
    alignSelf: "flex-end",
    backgroundColor: "#10131B",
    borderColor: "#1F2430",
    borderBottomRightRadius: 7,
  },
  messageText: {
    fontSize: 15,
    lineHeight: 24,
    textAlign: "right",
  },
  userMessageText: {
    color: "#FFFFFF",
  },
  doctorMessageText: {
    color: "#E5E7EB",
  },
  messageTime: {
    fontSize: 11,
    marginTop: 7,
    textAlign: "right",
  },
  userTime: {
    color: "#E9D5FF",
  },
  doctorTime: {
    color: "#9CA3AF",
  },
  inputContainer: {
    flexDirection: "row-reverse",
    alignItems: "flex-end",
    paddingHorizontal: 16,
    paddingVertical: 14,
    backgroundColor: "#10131B",
    borderTopWidth: 1,
    borderTopColor: "#1F2430",
    gap: 10,
  },
  input: {
    flex: 1,
    maxHeight: 110,
    backgroundColor: "#080A12",
    borderRadius: 18,
    paddingHorizontal: 15,
    paddingVertical: 12,
    color: "#FFFFFF",
    fontSize: 15,
    borderWidth: 1,
    borderColor: "#1F2430",
    textAlignVertical: "top",
  },
  sendButton: {
    backgroundColor: "#7C3AED",
    borderRadius: 16,
    paddingHorizontal: 20,
    paddingVertical: 13,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#A855F7",
  },
  sendButtonDisabled: {
    opacity: 0.6,
  },
  sendButtonText: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "900",
  },
});
