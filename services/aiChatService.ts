const AI_BASE_URL = "https://ahki-ai.onrender.com";

export async function sendMessageToAI(message: string) {
  try {
    const response = await fetch(`${AI_BASE_URL}/chat`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ message }),
    });

    if (!response.ok) {
      throw new Error(`Server error: ${response.status}`);
    }

    const data = await response.json();

    return data.reply; // إذا اسم المفتاح مختلف غيريه
  } catch (error) {
    console.error("AI Chat Error:", error);
    throw error;
  }
}