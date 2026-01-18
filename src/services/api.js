import axios from "axios";

export const api = axios.create({
  baseURL: "http://localhost:5000",
});

export const getSnacks = () => api.get("/snacks");
export const getStudents = () => api.get("/students");
export const getStudentById = (id) => api.get(`/students/${id}`);
export const createStudent = (data) => api.post("/students", data);
export const createOrder = (data) => api.post("/orders", data);
