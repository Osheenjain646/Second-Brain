import axios from "axios";

// Use environment variable, fallback to localhost, strip trailing slash
const rawApiBase = import.meta.env.VITE_API_BASE || "http://localhost:3000";
export const apiBase = rawApiBase.replace(/\/+$/, "");

const axiosInstance = axios.create({
    baseURL: apiBase,
    withCredentials: true
});

export default axiosInstance;
