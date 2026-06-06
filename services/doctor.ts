import AsyncStorage from "@react-native-async-storage/async-storage";
import API_BASE_URL from "./apiService";

export const doctorLogin = async (email: string, password: string) => {
  try {
    const url = `${API_BASE_URL}/Doctor/login`;

    console.log("LOGIN URL:", url);

    const controller = new AbortController();

    const timeoutId = setTimeout(() => {
      console.log("LOGIN TIMEOUT FIRED");
      controller.abort();
    }, 15000);

    const response = await fetch(url, {
      method: "POST",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
        "ngrok-skip-browser-warning": "true",
      },
      signal: controller.signal,
      body: JSON.stringify({
        email: email.trim(),
        password: password.trim(),
      }),
    });

    clearTimeout(timeoutId);

    console.log("LOGIN STATUS:", response.status);

    const text = await response.text();
    console.log("FULL RESPONSE:", text);

    if (!response.ok) {
      return null;
    }

    const data = JSON.parse(text);

    return {
      doctorId: data.doctorId || data.DoctorId,
      token: data.token || data.Token,
      fullNameAr: data.fullNameAr || data.FullNameAr,
      email: data.email || data.Email,
      specialty: data.specialty || data.Specialty,
    };
  } catch (error) {
    console.log("LOGIN ERROR:", error);
    return null;
  }
};
export const doctorGoogleLogin = async (idToken: string) => {
  try {
    const response = await fetch(`${API_BASE_URL}/Doctor/google-login`, {
      method: "POST",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
        "ngrok-skip-browser-warning": "true",
      },
      body: JSON.stringify({
        idToken,
      }),
    });

    const text = await response.text();

    console.log("GOOGLE LOGIN STATUS:", response.status);
    console.log("GOOGLE LOGIN RESPONSE:", text);

    if (!response.ok) {
      return null;
    }

    const data = JSON.parse(text);

    return {
      doctorId: data.doctorId || data.DoctorId,
      token: data.token || data.Token,
      fullNameAr: data.fullNameAr || data.FullNameAr,
      email: data.email || data.Email,
      specialty: data.specialty || data.Specialty,
    };
  } catch (error) {
    console.log("GOOGLE LOGIN ERROR:", error);
    return null;
  }
};
export const getDoctorById = async (doctorId: number) => {
  try {
    const response = await fetch(`${API_BASE_URL}/Doctor/${doctorId}`, {
      headers: {
        "ngrok-skip-browser-warning": "true",
      },
    });

    if (!response.ok) return null;

    return await response.json();
  } catch (error) {
    console.log("GET DOCTOR ERROR:", error);
    return null;
  }
};

export const createTreatmentPlanRequest = async (payload: any) => {
  try {
    const token = await AsyncStorage.getItem("doctorToken");

    const response = await fetch(`${API_BASE_URL}/DoctorTreatmentPlanRequest`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
        "ngrok-skip-browser-warning": "true",
      },
      body: JSON.stringify(payload),
    });

    console.log("CREATE PLAN STATUS:", response.status);

    if (!response.ok) {
      console.log("CREATE PLAN ERROR:", await response.text());
      return null;
    }

    return await response.json();
  } catch (error) {
    console.log("CREATE PLAN ERROR:", error);
    return null;
  }
};

export const getDoctorTreatmentPlanRequests = async (doctorId: number) => {
  try {
    const token = await AsyncStorage.getItem("doctorToken");

    const response = await fetch(
      `${API_BASE_URL}/DoctorTreatmentPlanRequest/doctor/${doctorId}`,
      {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
          "ngrok-skip-browser-warning": "true",
        },
      },
    );

    const text = await response.text();

    console.log("GET PLAN REQUESTS STATUS:", response.status);
    console.log("GET PLAN REQUESTS RAW:", text);

    if (!response.ok) return [];

    if (!text || text.trim() === "") return [];

    try {
      return JSON.parse(text);
    } catch (parseError) {
      console.log("GET PLAN REQUESTS JSON PARSE ERROR:", parseError);
      return [];
    }
  } catch (error) {
    console.log("GET PLAN REQUESTS ERROR:", error);
    return [];
  }
};

export const createCourseRequest = async (payload: any) => {
  const token = await AsyncStorage.getItem("doctorToken");

  const response = await fetch(`${API_BASE_URL}/DoctorCourseRequest`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
      "ngrok-skip-browser-warning": "true",
    },
    body: JSON.stringify(payload),
  });

  const text = await response.text();

  console.log("CREATE COURSE STATUS:", response.status);
  console.log("CREATE COURSE RESPONSE:", text);

  if (!response.ok) {
    throw new Error(text || "Failed to create course request");
  }

  return text ? JSON.parse(text) : null;
};

export const getDoctorCourseRequests = async (doctorId: number) => {
  try {
    const token = await AsyncStorage.getItem("doctorToken");

    const response = await fetch(
      `${API_BASE_URL}/DoctorCourseRequest/doctor/${doctorId}`,
      {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
          "ngrok-skip-browser-warning": "true",
        },
      },
    );

    if (!response.ok) return [];

    return await response.json();
  } catch (error) {
    console.log("GET COURSE REQUESTS ERROR:", error);
    return [];
  }
};

export const uploadCourseVideo = async (payload: {
  courseRequestId: number;
  stageId: number;
  videoTitle: string;
  videoDescription?: string;
  videoOrder: number;
  videoUri: string;
}) => {
  try {
    const token = await AsyncStorage.getItem("doctorToken");

    const formData = new FormData();

    formData.append("courseRequestId", String(payload.courseRequestId));
    formData.append("stageId", String(payload.stageId));
    formData.append("videoTitle", payload.videoTitle);
    formData.append("videoDescription", payload.videoDescription || "");
    formData.append("videoOrder", String(payload.videoOrder));

    formData.append("VideoFile", {
      uri: payload.videoUri,
      name: "course-video.mp4",
      type: "video/mp4",
    } as any);

    const response = await fetch(`${API_BASE_URL}/CourseVideo/upload`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "ngrok-skip-browser-warning": "true",
      },
      body: formData,
    });

    if (!response.ok) {
      console.log("UPLOAD VIDEO ERROR:", await response.text());
      return null;
    }

    return await response.json();
  } catch (error) {
    console.log("UPLOAD VIDEO ERROR:", error);
    return null;
  }
};

export const getCourseVideos = async (courseRequestId: number) => {
  try {
    const response = await fetch(
      `${API_BASE_URL}/CourseVideo/${courseRequestId}`,
      {
        headers: {
          "ngrok-skip-browser-warning": "true",
        },
      },
    );

    if (!response.ok) return [];

    return await response.json();
  } catch (error) {
    console.log("GET COURSE VIDEOS ERROR:", error);
    return [];
  }
};

export const publishCourse = async (courseRequestId: number) => {
  try {
    const token = await AsyncStorage.getItem("doctorToken");

    const response = await fetch(
      `${API_BASE_URL}/DoctorCourseRequest/${courseRequestId}/publish`,
      {
        method: "PUT",
        headers: {
          Authorization: `Bearer ${token}`,
          "ngrok-skip-browser-warning": "true",
        },
      },
    );

    if (!response.ok) {
      console.log("PUBLISH COURSE ERROR:", await response.text());
      return null;
    }

    return await response.json();
  } catch (error) {
    console.log("PUBLISH COURSE ERROR:", error);
    return null;
  }
};

export const getPublishedCoursesCount = async (doctorId: number) => {
  try {
    const token = await AsyncStorage.getItem("doctorToken");

    const response = await fetch(
      `${API_BASE_URL}/DoctorCourseRequest/doctor/${doctorId}/published-count`,
      {
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`,
          "ngrok-skip-browser-warning": "true",
        },
      },
    );

    if (!response.ok) return 0;

    return await response.json();
  } catch (error) {
    console.log("GET PUBLISHED COURSES COUNT ERROR:", error);
    return 0;
  }
};

export const uploadCourseImage = async (
  courseRequestId: number,
  imageUri: string,
) => {
  try {
    const token = await AsyncStorage.getItem("doctorToken");

    const formData = new FormData();

    formData.append("image", {
      uri: imageUri,
      name: "course-image.jpg",
      type: "image/jpeg",
    } as any);

    const response = await fetch(
      `${API_BASE_URL}/DoctorCourseRequest/${courseRequestId}/upload-image`,
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          "ngrok-skip-browser-warning": "true",
        },
        body: formData,
      },
    );

    if (!response.ok) {
      console.log("UPLOAD COURSE IMAGE ERROR:", await response.text());
      return null;
    }

    return await response.json();
  } catch (error) {
    console.log("UPLOAD COURSE IMAGE ERROR:", error);
    return null;
  }
};

export const completeTreatmentPlanItem = async (
  itemId: number,
  payload: {
    videoUri?: string;
    sessionDate?: string;
    sessionTime?: string;
    durationMinutes?: number;
    activityInstructions?: string;
  },
) => {
  try {
    const token = await AsyncStorage.getItem("doctorToken");

    const formData = new FormData();

    if (payload.videoUri) {
      formData.append("VideoFile", {
        uri: payload.videoUri,
        name: "plan-video.mp4",
        type: "video/mp4",
      } as any);
    }

    if (payload.sessionDate) {
      formData.append("SessionDate", payload.sessionDate);
    }

    if (payload.sessionTime) {
      formData.append("SessionTime", payload.sessionTime);
    }

    if (payload.durationMinutes) {
      formData.append("DurationMinutes", String(payload.durationMinutes));
    }

    if (payload.activityInstructions) {
      formData.append("ActivityInstructions", payload.activityInstructions);
    }

    const response = await fetch(
      `${API_BASE_URL}/DoctorTreatmentPlanRequest/items/${itemId}/complete`,
      {
        method: "PUT",
        headers: {
          Authorization: `Bearer ${token}`,
          "ngrok-skip-browser-warning": "true",
        },
        body: formData,
      },
    );

    const text = await response.text();

    if (!response.ok) {
      console.log("COMPLETE ITEM ERROR:", text);
      return null;
    }

    return text ? JSON.parse(text) : true;
  } catch (error) {
    console.log("COMPLETE PLAN ITEM ERROR:", error);
    return null;
  }
};

export const getTreatmentPlanRequestById = async (planRequestId: number) => {
  try {
    const token = await AsyncStorage.getItem("doctorToken");

    const response = await fetch(
      `${API_BASE_URL}/DoctorTreatmentPlanRequest/${planRequestId}`,
      {
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`,
          "ngrok-skip-browser-warning": "true",
        },
      },
    );

    if (!response.ok) {
      console.log("GET PLAN BY ID ERROR:", await response.text());
      return null;
    }

    return await response.json();
  } catch (error) {
    console.log("GET PLAN BY ID ERROR:", error);
    return null;
  }
};

export const getPendingRequests = async (doctorId: number) => {
  try {
    const [courses, plans] = await Promise.all([
      getDoctorCourseRequests(doctorId),
      getDoctorTreatmentPlanRequests(doctorId),
    ]);

    const allowedStatuses = ["pending", "approved", "rejected", "published"];

    const normalizeStatus = (status: any) =>
      status?.toString().trim().toLowerCase();

    const mapRequests = (items: any[], type: string) =>
      items
        .filter((x: any) => allowedStatuses.includes(normalizeStatus(x.status)))
        .map((x: any) => ({
          ...x,
          type,
          normalizedStatus: normalizeStatus(x.status),
        }));

    return [...mapRequests(courses, "course"), ...mapRequests(plans, "plan")];
  } catch (error) {
    console.log("GET REQUESTS ERROR:", error);
    return [];
  }
};

export const unlockTreatmentPlanItem = async (itemId: number) => {
  try {
    const token = await AsyncStorage.getItem("doctorToken");

    const response = await fetch(
      `${API_BASE_URL}/DoctorTreatmentPlanRequest/items/${itemId}/unlock`,
      {
        method: "PUT",
        headers: {
          Authorization: `Bearer ${token}`,
          "ngrok-skip-browser-warning": "true",
        },
      },
    );

    const text = await response.text();

    if (!response.ok) {
      console.log("UNLOCK ITEM ERROR:", text);
      return null;
    }

    return text ? JSON.parse(text) : true;
  } catch (error) {
    console.log("UNLOCK ITEM ERROR:", error);
    return null;
  }
};
export const uploadDoctorIntroVideo = async (
  doctorId: number,
  videoUri: string,
) => {
  try {
    const token = await AsyncStorage.getItem("doctorToken");

    const formData = new FormData();

    formData.append("Video", {
      uri: videoUri,
      name: "intro-video.mp4",
      type: "video/mp4",
    } as any);

    const response = await fetch(
      `${API_BASE_URL}/Doctor/${doctorId}/intro-video`,
      {
        method: "PUT",
        headers: {
          Authorization: `Bearer ${token}`,
          "ngrok-skip-browser-warning": "true",
        },
        body: formData,
      },
    );

    const text = await response.text();

    console.log("INTRO VIDEO STATUS:", response.status);
    console.log("INTRO VIDEO RESPONSE:", text);

    if (!response.ok) {
      return null;
    }

    return text ? JSON.parse(text) : true;
  } catch (error) {
    console.log("INTRO VIDEO UPLOAD ERROR:", error);
    return null;
  }
};
