import axios from "axios";

const api = axios.create({
  baseURL:
   "http://localhost:5000",

  headers: {
    "Content-Type": "application/json",
  },
});

// Request interceptor
api.interceptors.request.use((config) => {
  const user =
    JSON.parse(localStorage.getItem("pwaniUser"));

  if (user && user.token) {
    config.headers.Authorization =
      `Bearer ${user.token}`;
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