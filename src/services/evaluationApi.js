import api from "./api";

export const getEvaluation = async () => {
  const response = await api.get("/api/evaluations");
  return response.data;
};