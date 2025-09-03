// src/lib/axios/apiClient.ts
import { useAuthStore } from '@/store/auth.store';
import axios from 'axios';

const apiClient = axios.create({
    baseURL: import.meta.env.VITE_API_URL || 'http://localhost:4000/api/v1',
    withCredentials: true, // Required for cookies
});

apiClient.interceptors.response.use(
    (response) => response,
    async (error) => {
        const originalRequest = error.config;
        const { logout } = useAuthStore.getState();

        // Avoid infinite loop: Don't retry if request was to refresh-token
        if (originalRequest.url?.includes('/auth/refresh-token')) {
            logout(); // Token refresh failed → logout
            return Promise.reject(error);
        }

        // Case 1: Unauthorized (likely expired token)
        if (error.response?.status === 401 && !originalRequest._retry) {
            originalRequest._retry = true;

            try {
                // Attempt to refresh tokens
                await apiClient.post('/auth/refresh-token');
                return apiClient(originalRequest); // Retry original request
            } catch (refreshError) {
                logout(); // Clear auth state on refresh failure
                return Promise.reject(refreshError);
            }
        }

        // Case 2: Other errors
        return Promise.reject(error);
    }
);

export { apiClient };
