import api from "./api";

export const getCameras = async () => {
  const response = await api.get("/cameras/");
  return response.data;
};

export const getCameraById = async (cameraId) => {
  const response = await api.get(`/cameras/${cameraId}`);
  return response.data;
};

export const createCamera = async (cameraData) => {
  const response = await api.post("/cameras/", cameraData);
  return response.data;
};

export const deleteCamera = async (cameraId) => {
  const response = await api.delete(`/cameras/${cameraId}`);
  return response.data;
};