import axios from "axios";

const BASE_URL = "http://localhost:5000/api";

export const getTranscript = async (id) => {
  const response = await axios.get(
    `${BASE_URL}/transcript/${id}`
  );
  return response.data;
};