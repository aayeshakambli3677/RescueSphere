import api from "./api";

export const getRobotHealth = async () => {
  const response = await api.get("/robot-health/");
  return response.data;
};

export const getRobotHealthById = async (healthId) => {
  const response = await api.get(`/robot-health/${healthId}`);
  return response.data;
};

export const createRobotHealth = async (healthData) => {
  const response = await api.post(
    "/robot-health/",
    healthData
  );
  return response.data;
};

export const deleteRobotHealth = async (healthId) => {
  const response = await api.delete(
    `/robot-health/${healthId}`
  );
  return response.data;
};