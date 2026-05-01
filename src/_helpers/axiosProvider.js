import axios from 'axios';
import { sessionStorageGetItem, localStorageRemoveItem } from './globalFunctions';


const isLive =false

export const apiUrl = isLive ? 'https://Sam Global.jamsara.com/api/v1/' : 'http://localhost:4000/api/v1/';
export const socketApiUrl = isLive ? "https://Sam Global.jamsara.com/socket" : "http://localhost:4000/socket";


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
    if (authData?.token) {
        config.headers.Authorization = `Bearer ${authData.token}`;
    } else {
        // If no token found, redirect to login
        localStorageRemoveItem();
        // window.location.href = "/login";
        return Promise.reject(new Error("No authentication token found"));
    }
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
                localStorageRemoveItem();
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