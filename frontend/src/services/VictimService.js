import api from "./api";

export const getVictims = async () => {
  const response = await api.get("/victims/");
  return response.data;
};

export const getVictimById = async (victimId) => {
  const response = await api.get(`/victims/${victimId}`);
  return response.data;
};

export const createVictim = async (victimData) => {
  const response = await api.post(
    "/victims/",
    victimData
  );
  return response.data;
};

export const deleteVictim = async (victimId) => {
  const response = await api.delete(
    `/victims/${victimId}`
  );
  return response.data;
};