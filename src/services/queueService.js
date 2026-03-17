import api from "../utils/axios";

export const getQueue = (date) => {
  return api.get(`/queue?date=${date}`);
};

export const updateQueueStatus = async (id, status) => {
  try {
    return await api.patch(`/queue/${id}`, { status });
  } catch (error) {
    if (status === "in_progress") {
      return api.patch(`/queue/${id}`, { status: "in-progress" });
    }
    if (status === "in-progress") {
      return api.patch(`/queue/${id}`, { status: "in_progress" });
    }
    throw error;
  }
};
