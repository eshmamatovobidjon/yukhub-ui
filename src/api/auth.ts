import { api } from './axios';
import type { User } from '@/types';

export async function login(username: string, password: string): Promise<User> {
    const { data } = await api.post<User>('/api/v1/auth/login', {
        username,
        password,
    });
    return data;
}

export async function logout(): Promise<void> {
    await api.post('/api/v1/auth/logout');
}
