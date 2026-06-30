import api from "./api";
export const getCalls = async () => {
  const response = await api.get("/api/search");
  return response.data;
};