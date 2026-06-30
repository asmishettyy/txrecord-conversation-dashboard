import api from "./api";

export async function getAudio(recordId) {
  const response = await api.get(`/audio/${recordId}`, {
    responseType: "blob",
  });

  return response.data;
}