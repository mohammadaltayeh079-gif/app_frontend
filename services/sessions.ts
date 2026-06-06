import { getData, postData, putData } from "./apiService";

export async function createIndividualSession(
  doctorId: number,
  patientId: number,
  duration?: number
) {
  return await postData("Session/individual", {
    doctorId,
    patientId,
    duration,
  });
}

export async function createGroupSession(
  doctorId: number,
  duration?: number
) {
  return await postData("Session/group", {
    doctorId,
    duration,
  });
}

export async function joinGroupSession(
  sessionId: string,
  patientId: number
) {
  return await postData(`Session/${sessionId}/join`, patientId);
}

export async function getSessionByCode(sessionCode: string) {
  return await getData(`Session/code/${sessionCode}`);
}

export async function getSessionById(sessionId: string) {
  return await getData(`Session/${sessionId}`);
}

export async function getPatientSessions(patientId: number) {
  return await getData(`Session/patient/${patientId}`);
}

export async function startSession(sessionId: string) {
  return await putData(`Session/${sessionId}/start`, {});
}

export async function endSession(sessionId: string, reason: string) {
  return await putData(`Session/${sessionId}/end`, reason);
}