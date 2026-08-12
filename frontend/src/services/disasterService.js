import api from "./api";

export const getDisasters = async () => {
  const response = await api.get("/disasters/");
  return response.data;
};

export const getDisasterById = async (disasterId) => {
  const response = await api.get(`/disasters/${disasterId}`);
  return response.data;
};

export const createDisaster = async (disasterData) => {
  const response = await api.post(
    "/disasters/",
    disasterData
  );
  return response.data;
};

export const updateDisaster = async (
  disasterId,
  disasterData
) => {
  const response = await api.put(
    `/disasters/${disasterId}`,
    disasterData
  );
  return response.data;
};

export const deleteDisaster = async (disasterId) => {
  const response = await api.delete(
    `/disasters/${disasterId}`
  );
  return response.data;
};