import api from "../utils/axios";

export const getDoctorQueue = () => api.get("/doctor/queue");

export const addPrescription = (appointmentId, data) =>
  api.post(`/prescriptions/${appointmentId}`, data);

export const addReport = (appointmentId, data) =>
  api.post(`/reports/${appointmentId}`, data);