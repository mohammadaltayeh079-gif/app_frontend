import { getPendingRequests } from "@/services/doctor";
import AsyncStorage from "@react-native-async-storage/async-storage";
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
  const [selectedType, setSelectedType] = useState("all");

  useEffect(() => {
    loadRequests();
  }, []);

  const loadRequests = async () => {
    const doctorId = await AsyncStorage.getItem("doctorId");

    if (!doctorId) return;

    const data = await getPendingRequests(Number(doctorId));

    if (Array.isArray(data)) {
      setRequests(data);
    } else {
      setRequests([]);
    }
  };

  const filteredRequests =
    selectedType === "all"
      ? requests
      : requests.filter((x) => x.type === selectedType);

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

  return (
    <SafeAreaView style={styles.container}>
      <BackButton />

      <ScrollView showsVerticalScrollIndicator={false}>
        <Text style={styles.title}>طلبات قيد المراجعة</Text>

        <View style={styles.filterContainer}>
          <TouchableOpacity
            style={[
              styles.filterButton,
              selectedType === "all" && styles.activeButton,
            ]}
            onPress={() => setSelectedType("all")}
          >
            <Text style={styles.filterText}>الكل</Text>
          </TouchableOpacity>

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

        {filteredRequests.length === 0 ? (
          <Text style={styles.emptyText}>لا توجد طلبات قيد المراجعة</Text>
        ) : (
          filteredRequests.map((item, index) => (
            <View key={index} style={styles.card}>
              <View style={styles.badge}>
                <Text style={styles.badgeText}>{getTypeName(item.type)}</Text>
              </View>

              <Text style={styles.requestTitle}>{item.title}</Text>

              <Text style={styles.status}>قيد المراجعة</Text>
            </View>
          ))
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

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
    textAlign: "right",
    marginBottom: 20,
  },

  filterContainer: {
    flexDirection: "row-reverse",
    flexWrap: "wrap",
    gap: 10,
    marginBottom: 24,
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
    textAlign: "right",
    marginBottom: 8,
  },

  status: {
    fontSize: 14,
    color: "#F59E0B",
    textAlign: "right",
    fontWeight: "700",
  },
});
