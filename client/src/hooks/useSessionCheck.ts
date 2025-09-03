// src/hooks/useSessionCheck.ts
import { useQuery } from '@tanstack/react-query';
import { apiClient } from '@/lib/axios/apiClient';
import { useAuthStore } from '@/store/auth.store';

export const useSessionCheck = () => {
    const { login, logout } = useAuthStore();

    return useQuery({
        queryKey: ['session-check'],
        queryFn: async () => {
            const response = await apiClient.get('/auth/session');
            return response.data;
        },
        onSuccess: (data) => {
            login(data.data);
        },
        onError: () => {
            logout();
        },
        retry: false,
    });
};