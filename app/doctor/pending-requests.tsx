import { getPendingRequests } from "@/services/doctor";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { router } from "expo-router";
import { useEffect, useState } from "react";
import {
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import BackButton from "../../components/BackButton";

export default function PendingRequestsScreen() {
  const [requests, setRequests] = useState<any[]>([]);
  const [selectedType, setSelectedType] = useState("course");
  const [selectedStatus, setSelectedStatus] = useState("pending");

  useEffect(() => {
    loadRequests();
  }, []);

  const loadRequests = async () => {
    const doctorId = await AsyncStorage.getItem("doctorId");
    if (!doctorId) return;

    const data = await getPendingRequests(Number(doctorId));
    setRequests(data);
  };

  const filteredRequests = requests.filter((x) => {
    const matchesType = x.type === selectedType;

    if (selectedStatus === "approved") {
      return (
        matchesType &&
        (x.normalizedStatus === "approved" ||
          x.normalizedStatus === "published")
      );
    }

    return matchesType && x.normalizedStatus === selectedStatus;
  });

  const pendingCount = requests.filter(
    (x) => x.type === selectedType && x.normalizedStatus === "pending",
  ).length;

  const approvedCount = requests.filter(
    (x) =>
      x.type === selectedType &&
      (x.normalizedStatus === "approved" || x.normalizedStatus === "published"),
  ).length;

  const rejectedCount = requests.filter(
    (x) => x.type === selectedType && x.normalizedStatus === "rejected",
  ).length;

  const getTypeName = (type: string) => {
    switch (type) {
      case "course":
        return "دورة";
      case "plan":
        return "خطة علاجية";
      default:
        return "";
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case "pending":
        return "قيد المراجعة";
      case "approved":
        return "مقبولة";
      case "published":
        return "منشورة";
      case "rejected":
        return "مرفوضة";
      default:
        return status;
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <BackButton />
      <ScrollView showsVerticalScrollIndicator={false}>
        <Text style={styles.title}>طلبات قيد المراجعة</Text>

        <View style={styles.filterContainer}>
          <TouchableOpacity
            style={[
              styles.filterButton,
              selectedType === "course" && styles.activeButton,
            ]}
            onPress={() => setSelectedType("course")}
          >
            <Text style={styles.filterText}>الدورات</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.filterButton,
              selectedType === "plan" && styles.activeButton,
            ]}
            onPress={() => setSelectedType("plan")}
          >
            <Text style={styles.filterText}>الخطط</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.statusTabs}>
          <TouchableOpacity
            style={[
              styles.statusTab,
              selectedStatus === "pending" && styles.activeStatusTab,
            ]}
            onPress={() => setSelectedStatus("pending")}
          >
            <Text style={styles.statusTabText}>
              قيد المراجعة ({pendingCount})
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.statusTab,
              selectedStatus === "approved" && styles.activeStatusTab,
            ]}
            onPress={() => setSelectedStatus("approved")}
          >
            <Text style={styles.statusTabText}>مقبولة ({approvedCount})</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.statusTab,
              selectedStatus === "rejected" && styles.activeStatusTab,
            ]}
            onPress={() => setSelectedStatus("rejected")}
          >
            <Text style={styles.statusTabText}>مرفوضة ({rejectedCount})</Text>
          </TouchableOpacity>
        </View>

        {filteredRequests.length === 0 ? (
          <Text style={styles.emptyText}>لا توجد طلبات في هذا القسم </Text>
        ) : (
          filteredRequests.map((item, index) => (
            <View key={index} style={styles.card}>
              <View style={styles.badge}>
                <Text style={styles.badgeText}>{getTypeName(item.type)}</Text>
              </View>

              <Text style={styles.requestTitle}>{item.title}</Text>

              <Text
                style={[
                  styles.status,
                  item.normalizedStatus === "approved" && styles.approvedStatus,
                  item.normalizedStatus === "published" &&
                    styles.publishedStatus,
                  item.normalizedStatus === "rejected" && styles.rejectedStatus,
                ]}
              >
                {getStatusText(item.normalizedStatus)}
              </Text>

              {item.type === "course" &&
                item.normalizedStatus === "approved" && (
                  <TouchableOpacity
                    style={styles.uploadButton}
                    onPress={() =>
                      router.push({
                        pathname: "/doctor/upload-course-videos",
                        params: {
                          courseRequestId: String(item.courseRequestId),
                          title: String(item.title),
                        },
                      })
                    }
                  >
                    <Text style={styles.uploadButtonText}>
                      رفع فيديوهات الدورة
                    </Text>
                  </TouchableOpacity>
                )}

              {item.type === "plan" && item.normalizedStatus === "approved" && (
                <>
                  <TouchableOpacity
                    style={styles.uploadButton}
                    onPress={() =>
                      router.push({
                        pathname: "/doctor/complete-plan/[id]" as any,
                        params: {
                          id: String(item.planRequestId),
                        },
                      })
                    }
                  >
                    <Text style={styles.uploadButtonText}>
                      إكمال محتوى الخطة
                    </Text>
                  </TouchableOpacity>
                </>
              )}

              {item.type === "course" &&
                item.normalizedStatus === "published" && (
                  <Text style={styles.publishedNote}>
                    تم نشر الدورة، ويمكنك عرضها من تبويب دوراتي
                  </Text>
                )}

              {item.type === "plan" &&
                item.normalizedStatus === "published" && (
                  <Text style={styles.publishedNote}>
                    تم نشر الخطة، ويمكنك عرضها من تبويب الخطط العلاجية
                  </Text>
                )}
            </View>
          ))
        )}
      </ScrollView>
    </SafeAreaView>
  );
}
const rtlText = {
  textAlign: "right" as const,
  writingDirection: "rtl" as const,
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8FAFC",
    padding: 20,
  },

  title: {
    fontSize: 28,
    fontWeight: "800",
    color: "#0F172A",
    textAlign: "left",
    marginBottom: 20,
  },

  filterContainer: {
    flexDirection: "row-reverse",
    flexWrap: "wrap",
    gap: 10,
    marginBottom: 16,
    alignSelf: "flex-start",
  },
  filterButton: {
    backgroundColor: "#E2E8F0",
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 14,
  },

  activeButton: {
    backgroundColor: "#7C3AED",
  },

  filterText: {
    color: "#FFFFFF",
    fontWeight: "700",
    textAlign: "left",
    writingDirection: "rtl",
  },

  statusTabs: {
    flexDirection: "row-reverse",
    gap: 10,
    marginBottom: 24,
  },

  statusTab: {
    flex: 1,
    backgroundColor: "#E2E8F0",
    paddingVertical: 12,
    borderRadius: 14,
    alignItems: "center",
  },

  activeStatusTab: {
    backgroundColor: "#7C3AED",
  },

  statusTabText: {
    color: "#FFFFFF",
    fontWeight: "800",
    fontSize: 13,
  },

  emptyText: {
    marginTop: 40,
    textAlign: "center",
    color: "#64748B",
    fontSize: 15,
  },

  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    padding: 18,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: "#E2E8F0",
  },

  badge: {
    alignSelf: "flex-end",
    backgroundColor: "#EDE9FE",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 999,
    marginBottom: 10,
  },

  badgeText: {
    color: "#7C3AED",
    fontWeight: "700",
    fontSize: 12,
  },

  requestTitle: {
    fontSize: 17,
    fontWeight: "800",
    color: "#0F172A",
    textAlign: "left",
    marginBottom: 8,
  },

  status: {
    fontSize: 14,
    color: "#F59E0B",
    textAlign: "left",
    fontWeight: "700",
  },

  approvedStatus: {
    color: "#16A34A",
  },

  publishedStatus: {
    color: "#059669",
  },

  rejectedStatus: {
    color: "#DC2626",
  },

  uploadButton: {
    backgroundColor: "#4F46E5",
    paddingVertical: 12,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 12,
  },

  uploadButtonText: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "800",
  },

  publishedNote: {
    marginTop: 10,
    color: "#16A34A",
    fontSize: 13,
    fontWeight: "700",
    textAlign: "left",
  },
});
