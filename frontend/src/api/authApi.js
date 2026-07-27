import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL
    ? `${import.meta.env.VITE_API_URL}/api/auth`
    : "http://localhost:5000/api/auth",
});

export async function registerUser(payload) {
  const response = await api.post("/register", payload);
  return response.data;
}

export async function loginUser(payload) {
  const response = await api.post("/login", payload);
  return response.data;
}
