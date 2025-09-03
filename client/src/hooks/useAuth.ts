// src/hooks/useAuth.ts
import { useMutation } from '@tanstack/react-query';
import { apiClient } from '@/lib/axios/apiClient';
import { useAuthStore } from '@/store/auth.store';
import { useNavigate } from 'react-router-dom';
export const useGoogleAuth = () => {
    const { login, setLoading, setError } = useAuthStore();
    const navigate = useNavigate();

    return useMutation({
        mutationFn: (credential: string) => {
            return apiClient.post('/auth/google', { credential });
        },
        onMutate: () => {
            setLoading(true);
            setError(null);
        },
        onSuccess: (data) => {
            login(data.data.user);
            navigate('/app'); // Updated redirect path
        },
        onError: (error: Error) => {
            setError(error.message || 'Google auth failed');
        },
        onSettled: () => {
            setLoading(false);
        },
    });
};

export const useGitHubAuth = () => {
    const { login, setLoading, setError } = useAuthStore();
    const navigate = useNavigate();

    return useMutation({
        mutationFn: () => apiClient.get('/auth/github'),
        onMutate: () => {
            setLoading(true);
            setError(null);
        },
        onSuccess: (data) => {
            login(data.data.user);
            navigate('/app'); // Updated redirect path
        },
        onError: (error: Error) => {
            setError(error.message || 'GitHub auth failed');
        },
        onSettled: () => {
            setLoading(false);
        },
    });
};
export const useLogout = () => {
    const { logout } = useAuthStore();
    const navigate = useNavigate();

    return useMutation({
        mutationFn: () => apiClient.post('/auth/logout'),
        onSuccess: () => {
            logout();
            navigate('/auth/login');
        },
    });
};