import API_BASE_URL from "./apiService";

export const getAllExercises = async () => {
  const response = await fetch(`${API_BASE_URL}/Exercise`, {
    headers: {
      "ngrok-skip-browser-warning": "true",
    },
  });

  if (!response.ok) {
    throw new Error("Failed to fetch exercises");
  }

  return response.json();
};

export const getExerciseById = async (id: string) => {
  const response = await fetch(`${API_BASE_URL}/Exercise/${id}`, {
    headers: {
      "ngrok-skip-browser-warning": "true",
    },
  });

  if (!response.ok) {
    throw new Error("Failed to fetch exercise");
  }

  return response.json();
};