import axios from "axios";

const BASE_URL = "http://localhost:5000/api";

export const getSummary = async (id) => {
  const response = await axios.get(
    `${BASE_URL}/summary/${id}`
  );
  return response.data;
};