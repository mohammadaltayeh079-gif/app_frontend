const AI_API_URL = "https://ehki-ai.onrender.com/chat";

export async function sendMessageToAnis(userId: string, text: string) {
  const response = await fetch(AI_API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      user_id: userId,
      text: text,
    }),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data?.reply || "AI request failed");
  }

  return data.reply;
}
