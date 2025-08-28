import api from '../../config/api';
import { type LoginCredentials, type LoginResponse } from '../types/user';

export const authApi = {
    login: async (credentials: LoginCredentials): Promise<LoginResponse> => {
        const response = await api.post<LoginResponse>('users/login', credentials);
        return response.data;
    },

    logout: async (): Promise<void> => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
    },
};