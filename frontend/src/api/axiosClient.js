import axios from "axios";

export const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "http://localhost:5000/api";

const axiosClient = axios.create({
  baseURL: API_BASE_URL,
  headers: { "Content-Type": "application/json" },
  timeout: 15000,
});

// Attach auth token to every request
axiosClient.interceptors.request.use((config) => {
  const token = localStorage.getItem("staypk_token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// Normalise errors + handle expired sessions
axiosClient.interceptors.response.use(
  (response) => response,
  (error) => {
    const status = error?.response?.status;
    const message =
      error?.response?.data?.message ||
      error?.response?.data?.error ||
      error?.message ||
      "Something went wrong. Please try again.";

    if (status === 401) {
      localStorage.removeItem("staypk_token");
      localStorage.removeItem("staypk_user");
    }
    return Promise.reject({ status, message, raw: error });
  }
);

export default axiosClient;
