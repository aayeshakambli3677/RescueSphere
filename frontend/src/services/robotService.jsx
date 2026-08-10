
import api from "./api";

export const getRobots = async () => {
  const response = await api.get("/robots/");
  return response.data;
};

export const getRobotById = async (robotId) => {
  const response = await api.get(`/robots/${robotId}`);
  return response.data;
};

export const createRobot = async (robotData) => {
  const response = await api.post("/robots/", robotData);
  return response.data;
};

export const deleteRobot = async (robotId) => {
  const response = await api.delete(`/robots/${robotId}`);
  return response.data;
};
