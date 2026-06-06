import * as signalR from "@microsoft/signalr";
import API_BASE_URL from "./apiService";

let connection: signalR.HubConnection | null = null;

// const HUB_URL = API_BASE_URL.replace("/api", "/voiceCallHub");
const HUB_URL = API_BASE_URL.replace("/api", "/voice-call-hub");

export const startVoiceConnection = async () => {
  try {
    if (
      connection &&
      connection.state === signalR.HubConnectionState.Connected
    ) {
      return connection;
    }

    connection = new signalR.HubConnectionBuilder()
      .withUrl(HUB_URL)
      .withAutomaticReconnect()
      .build();

    connection.onclose((error) => {
      console.log("SignalR Closed:", error);
    });

    await connection.start();

    console.log("Voice SignalR Connected");

    return connection;
  } catch (error) {
    console.log("Voice SignalR Error:", error);
    return null;
  }
};

export const getVoiceConnection = () => connection;

export const joinVoiceSession = async (sessionCode: string) => {
  const conn = await startVoiceConnection();

  if (!conn) return;

  await conn.invoke("JoinVoiceSession", sessionCode);

  console.log("Joined Voice Session:", sessionCode);
};

export const sendOffer = async (sessionCode: string, offer: any) => {
  if (!connection) return;

  await connection.invoke("SendOffer", sessionCode, JSON.stringify(offer));
};

export const sendAnswer = async (sessionCode: string, answer: any) => {
  if (!connection) return;

  await connection.invoke("SendAnswer", sessionCode, JSON.stringify(answer));
};

export const sendIceCandidate = async (sessionCode: string, candidate: any) => {
  if (!connection) return;

  await connection.invoke(
    "SendIceCandidate",
    sessionCode,
    JSON.stringify(candidate)
  );
};

export const leaveVoiceSession = async (sessionCode: string) => {
  if (!connection) return;

  await connection.invoke("LeaveVoiceSession", sessionCode);
};

export const stopVoiceConnection = async () => {
  if (!connection) return;

  await connection.stop();
  connection = null;

  console.log("Voice SignalR Stopped");
};


export const requestToJoin = async (sessionCode: string) => {
  const conn = await startVoiceConnection();

  if (!conn) return;

  await conn.invoke("RequestToJoin", sessionCode);
};

export const acceptJoinRequest = async (sessionCode: string) => {
  const conn = await startVoiceConnection();

  if (!conn) return;

  await conn.invoke("AcceptJoinRequest", sessionCode);
};