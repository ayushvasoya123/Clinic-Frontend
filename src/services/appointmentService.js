import api from "../utils/axios";

export const bookAppointment = (data) => {
  return api.post("/appointments", data);
};

export const getMyAppointments = () => {
  return api.get("/appointments/my");
};

export const getAppointmentById = (id) => api.get(`/appointments/${id}`);

export const getMyPrescriptions = () => {
  return api.get("/prescriptions/my");
};

export const getMyReports = () => {
  return api.get("/reports/my");
};
