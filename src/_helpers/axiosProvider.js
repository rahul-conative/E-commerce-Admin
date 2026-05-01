import axios from 'axios';
import { sessionStorageGetItem } from './globalFunctions';

const trimTrailingSlash = (value = "") => value.replace(/\/+$/, "");

const configuredApiBase =
    process.env.REACT_APP_API_BASE_URL ||
    process.env.VITE_API_BASE_URL ||
    "http://localhost:4000";

const normalizedApiBase = trimTrailingSlash(configuredApiBase);

export const apiUrl = normalizedApiBase.endsWith("/api/v1")
    ? `${normalizedApiBase}/`
    : `${normalizedApiBase}/api/v1/`;

export const socketApiUrl =
    process.env.REACT_APP_SOCKET_URL ||
    process.env.VITE_SOCKET_URL ||
    `${normalizedApiBase.replace(/\/api\/v1$/, "")}/socket`;

const axiosPublic = axios.create({
    baseURL: apiUrl,
    headers: { "Content-Type": "application/json" },
});

const axiosPrivate = axios.create({
    baseURL: apiUrl,
    headers: { "Content-Type": "application/json" },
});

const axiosImage = axios.create({
    baseURL: apiUrl,
    headers: { 'Content-Type': 'multipart/form-data' },
});

const authRequestInterceptor = (config) => {
    const authData = sessionStorageGetItem();
    const token = authData?.token || localStorage.getItem("accessToken");
    if (!token) {
        return Promise.reject(new Error("No authentication token found"));
    }

    config.headers.Authorization = `Bearer ${token}`;
    return config;
};

const errorResponseInterceptor = (error) => {
    if (!error.response) {
        return Promise.reject({ message: "Network error. Please try again." });
    }

    switch (error.response.status) {

        case 403:
            return Promise.reject({
                message: error.response.data?.message || "Access denied. Insufficient permissions."
            });
        case 500:
            return Promise.reject({ message: "Internal server error. Please try again later." });
        default:
            return Promise.reject(error.response.data || { message: "An unknown error occurred" });
    }
};

// Add interceptors to authenticated instances
[axiosPrivate, axiosImage].forEach(instance => {
    instance.interceptors.request.use(authRequestInterceptor);
    instance.interceptors.response.use(
        (response) => {
            // Handle session expiration based on custom API code
            if (response?.data?.code === 3) {
                // window.location.href = "/login";
                return Promise.reject({ message: "Session expired" });
            }
            return response;
        },
        errorResponseInterceptor
    );
});

// Public instance only needs error handling
axiosPublic.interceptors.response.use(
    (response) => response,
    errorResponseInterceptor
);

// Image upload helper function
const uploadImageDirect = async (apiPath, formData) => {
    try {
        const response = await axiosImage.post(apiPath, formData);
        return response.data;
    } catch (error) {
        throw error;
    }
};

export { axiosPrivate, axiosPublic, axiosImage, uploadImageDirect };
