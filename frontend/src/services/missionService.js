import api from "./api";

export const getMissions = async () => {
  const response = await api.get("/missions/");
  return response.data;
};

export const getMissionById = async (missionId) => {
  const response = await api.get(
    `/missions/${missionId}`
  );

  return response.data;
};

export const createMission = async (missionData) => {
  const response = await api.post(
    "/missions/",
    missionData
  );

  return response.data;
};