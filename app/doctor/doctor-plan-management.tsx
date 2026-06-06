import API_BASE_URL from "@/services/apiService";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { router, useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

type Patient = {
  subscriptionId: number;
  patientId: number;
  patientName: string;
  subscribedAt: string;
  status: string;
  currentStageNumber: number;
  progressPercentage: number;
};

export default function DoctorPlanManagementScreen() {
  const { planId, planTitle } = useLocalSearchParams<{
    planId: string;
    planTitle: string;
  }>();

  const [patients, setPatients] = useState<Patient[]>([]);
  const [loading, setLoading] = useState(true);

  const loadPatients = async () => {
    try {
      const token =
        (await AsyncStorage.getItem("doctorToken")) ||
        (await AsyncStorage.getItem("token"));

      const response = await fetch(
        `${API_BASE_URL}/DoctorTreatmentPlanRequest/${planId}/patients`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      const data = await response.json();

      if (Array.isArray(data)) {
        setPatients(data);
      } else {
        setPatients([]);
      }
    } catch (error) {
      console.log("LOAD PLAN PATIENTS ERROR:", error);
      setPatients([]);
      Alert.alert("خطأ", "فشل تحميل المرضى");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadPatients();
  }, []);

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>إدارة مرضى الخطة</Text>

        <Text style={styles.planTitle}>{planTitle}</Text>

        {loading ? (
          <ActivityIndicator
            size="large"
            color="#4F46E5"
            style={{ marginTop: 40 }}
          />
        ) : patients.length === 0 ? (
          <Text style={styles.emptyText}>لا يوجد مرضى مشتركين بهذه الخطة</Text>
        ) : (
          patients.map((patient) => (
            <View key={patient.subscriptionId} style={styles.patientCard}>
              <Text style={styles.patientName}>{patient.patientName}</Text>

              <Text style={styles.info}>
                رقم المرحلة الحالية: {patient.currentStageNumber}
              </Text>

              <Text style={styles.info}>الحالة: {patient.status}</Text>

              <TouchableOpacity
                style={styles.manageButton}
                onPress={() =>
                  router.push({
                    pathname: "/doctor/patient-plan-progress",
                    params: {
                      planId,
                      patientId: String(patient.patientId),
                      patientName: patient.patientName,
                    },
                  } as any)
                }
              >
                <Text style={styles.manageButtonText}>إدارة التقدم</Text>
              </TouchableOpacity>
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
  },

  content: {
    padding: 20,
  },

  title: {
    fontSize: 25,
    fontWeight: "800",
    color: "#0F172A",
    textAlign: "right",
  },

  planTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#4F46E5",
    textAlign: "right",
    marginTop: 10,
    marginBottom: 25,
  },

  emptyText: {
    textAlign: "center",
    color: "#64748B",
    marginTop: 40,
    fontSize: 15,
  },

  patientCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 22,
    padding: 18,
    marginBottom: 18,
    borderWidth: 1,
    borderColor: "#E2E8F0",
  },

  patientName: {
    fontSize: 19,
    fontWeight: "800",
    color: "#0F172A",
    textAlign: "right",
    marginBottom: 10,
  },

  info: {
    fontSize: 14,
    color: "#64748B",
    textAlign: "right",
    marginTop: 6,
  },

  manageButton: {
    backgroundColor: "#4F46E5",
    paddingVertical: 12,
    borderRadius: 14,
    marginTop: 16,
    alignItems: "center",
  },

  manageButtonText: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "800",
  },
});
