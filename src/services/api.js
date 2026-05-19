import axios from "axios";

const api = axios.create({
  baseURL:
   "http://localhost:5000",
  timeout: 10000,

  headers: {
    "Content-Type": "application/json",
  },
});

// Request interceptor
api.interceptors.request.use((config) => {
  const user =
    JSON.parse(localStorage.getItem("pwaniUser"));

  if (user) {
    config.headers.Authorization =
      `Bearer fake-jwt-token`;
  }

  return config;
});

// Response interceptor
api.interceptors.response.use(
  (response) => response,

  (error) => {
    console.error(
      "API ERROR:",
      error.response?.data || error.message
    );

    return Promise.reject(error);
  }
);

export default api;