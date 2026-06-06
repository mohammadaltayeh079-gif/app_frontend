
import { Platform } from "react-native";

const API_BASE_URL =
  Platform.OS === "web"
    ? "http://localhost:5179/api"
    : "https://consensus-headrest-twelve.ngrok-free.dev/api";

export default API_BASE_URL;



// ========== GET ==========
export async function getData(endpoint: string) {
  try {
    const url = `${API_BASE_URL}/${endpoint}`;

    console.log("GET URL:", url);

    const response = await fetch(url);

    console.log("GET STATUS:", response.status);

    if (!response.ok) {
      const errorText = await response.text();

      console.log("GET ERROR BODY:", errorText);

      throw new Error(`Server error: ${response.status}`);
    }

    const data = await response.json();

    console.log("GET RESPONSE:", data);

    return data;
  } catch (error) {
    console.error("GET Error:", error);
    throw error;
  }
}

// ========== POST ==========
export async function postData(endpoint: string, body: any) {
  try {
    const url = `${API_BASE_URL}/${endpoint}`;

    console.log("POST URL:", url);
    console.log("POST BODY:", body);

    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });

    console.log("POST STATUS:", response.status);

    if (!response.ok) {
      const errorText = await response.text();

      console.log("POST ERROR BODY:", errorText);

      throw new Error(`Server error: ${response.status}`);
    }

    const data = await response.json();

    console.log("POST RESPONSE:", data);

    return data;
  } catch (error) {
    console.error("POST Error:", error);
    throw error;
  }
}

// ========== PUT ==========
export async function putData(endpoint: string, body: any) {
  try {
    const url = `${API_BASE_URL}/${endpoint}`;

    console.log("PUT URL:", url);
    console.log("PUT BODY:", body);

    const response = await fetch(url, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });

    console.log("PUT STATUS:", response.status);

    if (!response.ok) {
      const errorText = await response.text();

      console.log("PUT ERROR BODY:", errorText);

      throw new Error(`Server error: ${response.status}`);
    }

    const data = await response.json();

    console.log("PUT RESPONSE:", data);

    return data;
  } catch (error) {
    console.error("PUT Error:", error);
    throw error;
  }
}

// ========== DELETE ==========
export async function deleteData(endpoint: string) {
  try {
    const url = `${API_BASE_URL}/${endpoint}`;

    console.log("DELETE URL:", url);

    const response = await fetch(url, {
      method: "DELETE",
    });

    console.log("DELETE STATUS:", response.status);

    if (!response.ok) {
      const errorText = await response.text();

      console.log("DELETE ERROR BODY:", errorText);

      throw new Error(`Server error: ${response.status}`);
    }

    const data = await response.json();

    console.log("DELETE RESPONSE:", data);

    return data;
  } catch (error) {
    console.error("DELETE Error:", error);
    throw error;
  }
}