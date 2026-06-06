import {
  acceptJoinRequest,
  getVoiceConnection,
  joinVoiceSession,
  leaveVoiceSession,
  sendAnswer,
  sendIceCandidate,
} from "@/services/callSignalR";
import { router, useLocalSearchParams } from "expo-router";
import { useEffect, useRef, useState } from "react";
import BackButton from "../../components/BackButton";

import {
  Alert,
  Platform,
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

export default function DoctorIndividualMeetingScreen() {
  const { code, sessionId, patientName } = useLocalSearchParams<{
    code: string;
    sessionId?: string;
    patientName?: string;
  }>();

  const peerRef = useRef<any>(null);
  const localStreamRef = useRef<any>(null);
  const remoteAudioRef = useRef<any>(null);
  const callAcceptedRef = useRef(false);

  const [callStatus, setCallStatus] = useState("جاري تجهيز الصوت...");
  const [incomingRequest, setIncomingRequest] = useState(false);
  const [callAccepted, setCallAccepted] = useState(false);

  const [isMuted, setIsMuted] = useState(false);

  const toggleMute = () => {
    const audioTrack = localStreamRef.current?.getAudioTracks?.()[0];

    if (!audioTrack) return;

    audioTrack.enabled = !audioTrack.enabled;

    setIsMuted(!audioTrack.enabled);
  };
  useEffect(() => {
    callAcceptedRef.current = callAccepted;
  }, [callAccepted]);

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
          setCallStatus("فشل الاتصال بـ SignalR");
          return;
        }

        connection.off("ReceiveOffer");
        connection.off("ReceiveIceCandidate");
        connection.off("ReceiveJoinRequest");
        connection.off("JoinRequestAccepted");

        connection.on("ReceiveJoinRequest", () => {
          setIncomingRequest(true);
          setCallStatus("يوجد طلب دخول من المريض");
        });

        let mediaDevices: any;
        let RTCPeerConnectionClass: any;
        let RTCSessionDescriptionClass: any;
        let RTCIceCandidateClass: any;

        if (Platform.OS === "web") {
          mediaDevices = navigator.mediaDevices;
          RTCPeerConnectionClass = RTCPeerConnection;
          RTCSessionDescriptionClass = RTCSessionDescription;
          RTCIceCandidateClass = RTCIceCandidate;
        } else {
          const webrtc = await import("react-native-webrtc");
          mediaDevices = webrtc.mediaDevices;
          RTCPeerConnectionClass = webrtc.RTCPeerConnection;
          RTCSessionDescriptionClass = webrtc.RTCSessionDescription;
          RTCIceCandidateClass = webrtc.RTCIceCandidate;
        }

        const localStream = await mediaDevices.getUserMedia({
          audio: true,
          video: false,
        });

        localStreamRef.current = localStream;

        const peer = new RTCPeerConnectionClass({
          iceServers: [{ urls: "stun:stun.l.google.com:19302" }],
        });

        peerRef.current = peer;

        localStream.getTracks().forEach((track: any) => {
          peer.addTrack(track, localStream);
        });

        peer.onicecandidate = async (event: any) => {
          if (event.candidate) {
            await sendIceCandidate(sessionCode, event.candidate);
          }
        };

        peer.ontrack = (event: any) => {
          setCallStatus("المكالمة الصوتية متصلة");

          if (Platform.OS === "web" && event.streams?.[0]) {
            const audio = new Audio();
            audio.srcObject = event.streams[0];
            audio.autoplay = true;
            audio.play().catch(() => {});
            remoteAudioRef.current = audio;
          }
        };

        connection.on("ReceiveOffer", async (offerString: string) => {
          if (!callAcceptedRef.current) return;

          const offer = JSON.parse(offerString);

          await peer.setRemoteDescription(
            new RTCSessionDescriptionClass(offer),
          );

          const answer = await peer.createAnswer();

          await peer.setLocalDescription(answer);

          await sendAnswer(sessionCode, answer);

          setCallStatus("تم قبول الاتصال الصوتي");
        });

        connection.on(
          "ReceiveIceCandidate",
          async (candidateString: string) => {
            const candidate = JSON.parse(candidateString);

            await peer.addIceCandidate(new RTCIceCandidateClass(candidate));
          },
        );

        setCallStatus("بانتظار دخول المريض...");
      } catch (error) {
        console.log("WEBRTC DOCTOR ERROR:", error);
        Alert.alert("خطأ", "فشل تشغيل المايكروفون");
        setCallStatus("فشل تشغيل المايكروفون");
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

  const handleAcceptCall = async () => {
    if (!code) return;

    callAcceptedRef.current = true;
    setCallAccepted(true);
    setIncomingRequest(false);
    setCallStatus("تم قبول طلب الدخول، بانتظار فتح المكالمة...");

    await acceptJoinRequest(String(code));
  };

  const handleEndCall = async () => {
    Alert.alert("إنهاء الجلسة", "هل أنت متأكد من إنهاء الجلسة؟", [
      {
        text: "إلغاء",
        style: "cancel",
      },
      {
        text: "إنهاء",
        style: "destructive",
        onPress: async () => {
          localStreamRef.current?.getTracks?.()?.forEach((track: any) => {
            track.stop();
          });

          peerRef.current?.close?.();
          peerRef.current = null;

          if (code) {
            await leaveVoiceSession(String(code));
          }

          router.replace("/doctor/individual-session" as any);
        },
      },
    ]);
  };

  return (
    <SafeAreaView style={styles.container}>
      <BackButton />
      <View style={styles.roomContainer}>
        <View style={styles.topBar}>
          <TouchableOpacity style={styles.topButton} onPress={handleEndCall}>
            <Text style={styles.topButtonText}>⌄</Text>
          </TouchableOpacity>

          <View style={styles.headerCenter}>
            <Text style={styles.title}>جلسة صوتية فردية</Text>
            <Text style={styles.subtitle}>غرفة الدكتور</Text>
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
            <Text style={styles.doctorName}>أنت</Text>
            <Text style={styles.roleText}>الدكتور</Text>
          </View>

          <View style={styles.patientPlanet}>
            <View style={styles.patientAvatar}>
              <Text style={styles.avatarText}>
                {(patientName || "م").charAt(0)}
              </Text>
            </View>
            <Text style={styles.patientName}>{patientName || "المريض"}</Text>
            <Text style={styles.listenText}>
              {callAccepted ? "متصل" : "بانتظار الدخول"}
            </Text>
          </View>
        </View>

        {incomingRequest && !callAccepted && (
          <TouchableOpacity
            style={styles.acceptButton}
            activeOpacity={0.9}
            onPress={handleAcceptCall}
          >
            <Text style={styles.acceptButtonText}>قبول دخول المريض</Text>
          </TouchableOpacity>
        )}

        <View style={styles.bottomControls}>
          <TouchableOpacity style={styles.controlButton} onPress={toggleMute}>
            <Text style={styles.controlEmoji}>{isMuted ? "🔇" : "🎤"}</Text>
            <Text style={styles.controlText}>
              {isMuted ? "إلغاء الكتم" : "كتم الصوت"}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.leaveControl} onPress={handleEndCall}>
            <Text style={styles.controlEmoji}>🚪</Text>
            <Text style={styles.controlText}>إنهاء</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0F172A",
    justifyContent: "center",
    paddingHorizontal: 20,
  },
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 28,
    padding: 24,
  },
  title: {
    fontSize: 26,
    fontWeight: "800",
    color: "#0F172A",
    textAlign: "center",
    marginBottom: 24,
  },
  label: {
    fontSize: 13,
    color: "#64748B",
    textAlign: "right",
    marginBottom: 6,
    marginTop: 10,
  },
  value: {
    fontSize: 18,
    fontWeight: "700",
    color: "#0F172A",
    textAlign: "right",
  },
  code: {
    fontSize: 24,
    fontWeight: "800",
    color: "#4F46E5",
    textAlign: "center",
    marginTop: 6,
  },
  statusBox: {
    marginTop: 22,
    backgroundColor: "#EEF2FF",
    borderRadius: 18,
    padding: 16,
  },
  statusText: {
    color: "#4338CA",
    fontSize: 15,
    fontWeight: "800",
    textAlign: "center",
  },
  acceptButton: {
    marginTop: 20,
    backgroundColor: "#16A34A",
    borderRadius: 18,
    minHeight: 54,
    justifyContent: "center",
    alignItems: "center",
  },
  acceptButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "800",
  },
  endButton: {
    marginTop: 20,
    backgroundColor: "#DC2626",
    borderRadius: 18,
    minHeight: 54,
    justifyContent: "center",
    alignItems: "center",
  },
  endButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "800",
  },
  roomContainer: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 20,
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

  subtitle: {
    color: "#C4B5FD",
    fontSize: 14,
    marginTop: 4,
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
