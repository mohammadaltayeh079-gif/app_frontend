import API_BASE_URL, { getData, postData } from "./apiService";

export async function getTreatmentPlans() {
  return await getData("TreatmentPlan");
}

export async function getTreatmentPlanById(id: string) {
  return await getData(`TreatmentPlan/${id}`);
}

export async function subscribeTreatmentPlan(
  planId: number,
  patientId: number
) {
  return await postData("TreatmentPlan/subscribe", {
    planId,
    patientId,
  });
}

export async function getPatientSubscriptions(patientId: number) {
  return await getData(
    `TreatmentPlan/patient/${patientId}/subscriptions`
  );
}