import { getData } from "./apiService";

// جلب كل الكورسات
export function getCourses() {
  return getData("Course");
}

// جلب كورس واحد
export function getCourseById(id: string) {
  return getData(`Course/${id}`);
}