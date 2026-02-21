import { env } from "@/env";
import axios from "axios";
import useAuthStore from "@/store/useAuthStore";

// Create axios instance
const api = axios.create({
  baseURL: env.VITE_API_URL,
});

// Set initial token if available
const accessToken = localStorage.getItem("accessToken");
if (accessToken) {
  api.defaults.headers.common["Authorization"] = `Bearer ${accessToken}`;
}

// Add a response interceptor
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401) {
      const { clearToken } = useAuthStore.getState();
      clearToken();
    }
    return Promise.reject(error);
  },
);

export default api;
