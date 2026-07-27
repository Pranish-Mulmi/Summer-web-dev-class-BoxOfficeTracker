import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL
    ? `${import.meta.env.VITE_API_URL}/api/ai`
    : "http://localhost:5000/api/ai",
});

export async function getAIInsights() {
  const response = await api.post("/insights");
  return response.data; // array of { insight, supportingData }
}
