import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL
    ? `${import.meta.env.VITE_API_URL}/api/movies`
    : "http://localhost:5000/api/movies",
});

// Attach the JWT (if logged in) to every request automatically
api.interceptors.request.use((config) => {
  const stored = localStorage.getItem("auth");
  if (stored) {
    const { token } = JSON.parse(stored);
    if (token) config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export async function getMovies(params = {}) {
  const response = await api.get("/", { params });
  return response.data;
}

export async function getGenreRevenue() {
  const response = await api.get("/by-genre-revenue");
  return response.data;
}

export async function getMyMovies() {
  const response = await api.get("/mine");
  return response.data;
}

export async function addMovie(movie) {
  const response = await api.post("/", movie);
  return response.data;
}

export async function updateMovie(movieId, movie) {
  const response = await api.put(`/${movieId}`, movie);
  return response.data;
}

export async function deleteMovie(movieId) {
  const response = await api.delete(`/${movieId}`);
  return response.data;
}
