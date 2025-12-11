// src/courseStorage.js

const KEY = "courses";

export function getCourses() {
  return JSON.parse(localStorage.getItem(KEY)) || [];
}

export function saveCourses(courses) {
  localStorage.setItem(KEY, JSON.stringify(courses));
}

export function addCourse(course) {
  const courses = getCourses();
  courses.push({ ...course, id: Date.now().toString() });
  saveCourses(courses);
}

export function getCourseById(id) {
  return getCourses().find((c) => c.id === id);
}

export function updateCourse(id, updatedCourse) {
  const courses = getCourses().map(c =>
    c.id === id ? { ...c, ...updatedCourse } : c
  );
  saveCourses(courses);
}

export function deleteCourse(id) {
  const courses = getCourses().filter(c => c.id !== id);
  saveCourses(courses);
}
