import api from "./api";

export const getAlerts = async () => {
  const response = await api.get("/alerts/");
  return response.data;
};

export const getAlertById = async (alertId) => {
  const response = await api.get(`/alerts/${alertId}`);
  return response.data;
};

export const createAlert = async (alertData) => {
  const response = await api.post("/alerts/", alertData);
  return response.data;
};

export const resolveAlert = async (alertId) => {
  const response = await api.put(`/alerts/${alertId}/resolve`);
  return response.data;
};