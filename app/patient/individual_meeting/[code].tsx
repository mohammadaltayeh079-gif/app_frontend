import {
  getVoiceConnection,
  joinVoiceSession,
  leaveVoiceSession,
  requestToJoin,
  sendIceCandidate,
  sendOffer,
} from "@/services/callSignalR";
import { router, useLocalSearchParams } from "expo-router";
import { useEffect, useRef, useState } from "react";
import BackButton from "../../../components/BackButton";

import {
  Alert,
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

export default function IndividualMeetingScreen() {
  const { code, sessionId } = useLocalSearchParams<{
    code: string;
    sessionId?: string;
  }>();

  const peerRef = useRef<any>(null);

  const localStreamRef = useRef<any>(null);

  const [callStatus, setCallStatus] = useState("جاري الاتصال...");

  const [callAccepted, setCallAccepted] = useState(false);
  const [isMuted, setIsMuted] = useState(false);

  const toggleMute = () => {
    const audioTrack = localStreamRef.current?.getAudioTracks?.()[0];

    if (!audioTrack) return;

    audioTrack.enabled = !audioTrack.enabled;

    setIsMuted(!audioTrack.enabled);
  };

  useEffect(() => {
    const setupWebRTC = async () => {
      try {
        if (!code) {
          setCallStatus("كود الجلسة غير موجود");
          return;
        }

        const sessionCode = String(code);

        await joinVoiceSession(sessionCode);

        const connection = getVoiceConnection();

        if (!connection) {
          setCallStatus("فشل الاتصال بالسيرفر");
          return;
        }

        const {
          mediaDevices,
          RTCIceCandidate,
          RTCPeerConnection,
          RTCSessionDescription,
        } = await import("react-native-webrtc");

        const localStream = await mediaDevices.getUserMedia({
          audio: true,
          video: false,
        });
        console.log(
          "PATIENT AUDIO TRACKS:",
          localStream.getAudioTracks().length,
        );
        console.log(
          "PATIENT AUDIO ENABLED:",
          localStream.getAudioTracks()[0]?.enabled,
        );
        console.log(
          "PATIENT AUDIO MUTED:",
          localStream.getAudioTracks()[0]?.muted,
        );

        localStreamRef.current = localStream;

        const peer = new RTCPeerConnection({
          iceServers: [
            {
              urls: "stun:stun.l.google.com:19302",
            },
          ],
        });

        peerRef.current = peer;

        localStream.getAudioTracks().forEach((track: any) => {
          track.enabled = true;
          peer.addTrack(track, localStream);
        });

        (peer as any).onicecandidate = async (event: any) => {
          if (event.candidate) {
            await sendIceCandidate(sessionCode, event.candidate);
          }
        };

        (peer as any).ontrack = () => {
          setCallStatus("المكالمة الصوتية متصلة");
        };

        connection.off("ReceiveAnswer");
        connection.off("ReceiveIceCandidate");
        connection.off("JoinRequestAccepted");

        connection.on("JoinRequestAccepted", async () => {
          setCallAccepted(true);

          setCallStatus("تم قبول طلب الدخول");

          const offer = await peer.createOffer();

          await peer.setLocalDescription(offer);

          await sendOffer(sessionCode, offer);

          setCallStatus("جاري الاتصال بالدكتور...");
        });

        connection.on("ReceiveAnswer", async (answerString: string) => {
          const answer = JSON.parse(answerString);

          await peer.setRemoteDescription(new RTCSessionDescription(answer));

          setCallStatus("تم الاتصال بالدكتور");
        });

        connection.on(
          "ReceiveIceCandidate",
          async (candidateString: string) => {
            const candidate = JSON.parse(candidateString);

            await peer.addIceCandidate(new RTCIceCandidate(candidate));
          },
        );

        await requestToJoin(sessionCode);

        setCallStatus("بانتظار موافقة الدكتور...");
      } catch (error) {
        console.log("WEBRTC PATIENT ERROR:", error);

        Alert.alert("خطأ", "فشل تشغيل المكالمة");

        setCallStatus("فشل تشغيل المكالمة");
      }
    };

    setupWebRTC();

    return () => {
      localStreamRef.current?.getTracks?.()?.forEach((track: any) => {
        track.stop();
      });

      peerRef.current?.close?.();

      peerRef.current = null;

      if (code) {
        leaveVoiceSession(String(code));
      }
    };
  }, [code]);

  const handleLeave = async () => {
    Alert.alert("مغادرة الجلسة", "هل أنت متأكد من مغادرة الجلسة؟", [
      {
        text: "إلغاء",
        style: "cancel",
      },
      {
        text: "مغادرة",
        style: "destructive",
        onPress: async () => {
          localStreamRef.current?.getTracks?.()?.forEach((track: any) => {
            track.stop();
          });

          peerRef.current?.close?.();

          if (code) {
            await leaveVoiceSession(String(code));
          }

          router.back();
        },
      },
    ]);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <BackButton />
      <View style={styles.container}>
        <View style={styles.topBar}>
          <TouchableOpacity
            style={styles.topButton}
            onPress={() => router.back()}
          >
            <Text style={styles.topButtonText}>⌄</Text>
          </TouchableOpacity>

          <View style={styles.headerCenter}>
            <Text style={styles.title}>جلسة صوتية فردية</Text>
          </View>

          <View style={styles.topButton}>
            <Text style={styles.topButtonText}>⋮</Text>
          </View>
        </View>

        <View style={styles.liveBadge}>
          <Text style={styles.liveDot}>●</Text>
          <Text style={styles.liveText}>مباشر الآن</Text>
        </View>

        <View style={styles.spaceArea}>
          <View style={styles.orbitLarge} />
          <View style={styles.orbitMedium} />
          <View style={styles.orbitSmall} />

          <View style={styles.doctorPlanet}>
            <View style={styles.doctorAvatar}>
              <Text style={styles.avatarText}>د</Text>
            </View>
            <Text style={styles.doctorName}>الدكتور</Text>
          </View>

          <View style={styles.patientPlanet}>
            <View style={styles.patientAvatar}>
              <Text style={styles.avatarText}>أ</Text>
            </View>
            <Text style={styles.patientName}>أنت</Text>
            <Text style={styles.listenText}>
              {callAccepted ? "متصل" : "بانتظار الموافقة"}
            </Text>
          </View>
        </View>

        <View style={styles.bottomControls}>
          <TouchableOpacity style={styles.controlButton} onPress={toggleMute}>
            <Text style={styles.controlEmoji}>{isMuted ? "🔇" : "🎤"}</Text>
            <Text style={styles.controlText}>
              {isMuted ? "إلغاء الكتم" : "كتم الصوت"}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.leaveControl} onPress={handleLeave}>
            <Text style={styles.controlEmoji}>🚪</Text>
            <Text style={styles.controlText}>مغادرة</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
}

// خلي الـ styles كما هي بدون تغيير

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#0F172A",
  },

  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },

  webText: {
    color: "white",
    fontSize: 18,
    fontWeight: "700",
  },

  container: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 20,
  },

  title: {
    fontSize: 28,
    fontWeight: "700",
    color: "#FFFFFF",
    textAlign: "center",
    marginTop: 20,
  },

  subtitle: {
    color: "#CBD5E1",
    fontSize: 16,
    textAlign: "center",
    marginTop: 12,
  },

  code: {
    color: "#6366F1",
    fontSize: 24,
    fontWeight: "700",
    textAlign: "center",
    marginTop: 8,
  },

  meetingBox: {
    backgroundColor: "#1E293B",
    borderRadius: 20,
    padding: 24,
    alignItems: "center",
    justifyContent: "center",
    minHeight: 260,
  },

  smallText: {
    color: "#94A3B8",
    fontSize: 15,
    textAlign: "center",
    lineHeight: 24,
  },

  sessionIdText: {
    color: "#64748B",
    fontSize: 13,
    textAlign: "center",
    marginTop: 12,
  },

  leaveButton: {
    backgroundColor: "#EF4444",
    borderRadius: 14,
    paddingVertical: 16,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 20,
  },

  leaveButtonText: {
    color: "#FFFFFF",
    fontSize: 17,
    fontWeight: "700",
  },
  topBar: {
    flexDirection: "row-reverse",
    alignItems: "center",
    justifyContent: "space-between",
  },

  topButton: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: "rgba(255,255,255,0.10)",
    alignItems: "center",
    justifyContent: "center",
  },

  topButtonText: {
    color: "#FFFFFF",
    fontSize: 24,
    fontWeight: "800",
  },

  headerCenter: {
    alignItems: "center",
  },

  liveBadge: {
    alignSelf: "center",
    flexDirection: "row-reverse",
    alignItems: "center",
    backgroundColor: "rgba(255,255,255,0.08)",
    borderRadius: 999,
    paddingVertical: 8,
    paddingHorizontal: 16,
    marginTop: 18,
    gap: 8,
  },

  liveDot: {
    color: "#EF4444",
    fontSize: 12,
  },

  liveText: {
    color: "#FFFFFF",
    fontSize: 13,
    fontWeight: "800",
  },

  spaceArea: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    position: "relative",
  },

  orbitLarge: {
    position: "absolute",
    width: 310,
    height: 310,
    borderRadius: 155,
    borderWidth: 1,
    borderColor: "rgba(167,139,250,0.20)",
  },

  orbitMedium: {
    position: "absolute",
    width: 230,
    height: 230,
    borderRadius: 115,
    borderWidth: 1,
    borderColor: "rgba(167,139,250,0.25)",
  },

  orbitSmall: {
    position: "absolute",
    width: 150,
    height: 150,
    borderRadius: 75,
    borderWidth: 1,
    borderColor: "rgba(167,139,250,0.30)",
  },

  doctorPlanet: {
    width: 150,
    height: 150,
    borderRadius: 75,
    backgroundColor: "rgba(251,191,36,0.22)",
    borderWidth: 2,
    borderColor: "#FBBF24",
    justifyContent: "center",
    alignItems: "center",
  },

  doctorAvatar: {
    width: 70,
    height: 70,
    borderRadius: 35,
    backgroundColor: "#FDE68A",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 8,
  },

  avatarText: {
    fontSize: 28,
    fontWeight: "900",
    color: "#312E81",
  },

  doctorName: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "900",
  },

  roleText: {
    color: "#FDE68A",
    fontSize: 12,
    marginTop: 3,
  },

  patientPlanet: {
    position: "absolute",
    bottom: 45,
    width: 112,
    height: 112,
    borderRadius: 56,
    backgroundColor: "rgba(34,211,238,0.18)",
    borderWidth: 2,
    borderColor: "#67E8F9",
    justifyContent: "center",
    alignItems: "center",
  },

  patientAvatar: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: "#A5F3FC",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 5,
  },

  patientName: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "900",
  },

  listenText: {
    color: "#67E8F9",
    fontSize: 11,
    marginTop: 2,
  },

  bottomControls: {
    flexDirection: "row-reverse",
    justifyContent: "space-around",
    backgroundColor: "rgba(255,255,255,0.08)",
    borderRadius: 28,
    paddingVertical: 18,
    marginBottom: 18,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.12)",
  },

  controlButton: {
    alignItems: "center",
    gap: 6,
  },

  leaveControl: {
    alignItems: "center",
    gap: 6,
  },

  controlEmoji: {
    fontSize: 26,
  },

  controlText: {
    color: "#FFFFFF",
    fontSize: 12,
    fontWeight: "700",
  },
});
