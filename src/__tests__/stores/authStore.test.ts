import { describe, it, expect, beforeEach } from 'vitest';
import { useAuthStore } from '@/stores/authStore';

describe('authStore', () => {
    beforeEach(() => {
        useAuthStore.getState().logout();
    });

    it('starts with null user', () => {
        expect(useAuthStore.getState().user).toBeNull();
    });

    it('setUser sets the user', () => {
        useAuthStore
            .getState()
            .setUser({ username: 'testuser', tenant_name: 'TestCo' });
        expect(useAuthStore.getState().user).toEqual({
            username: 'testuser',
            tenant_name: 'TestCo',
        });
    });

    it('logout clears the user', () => {
        useAuthStore
            .getState()
            .setUser({ username: 'testuser', tenant_name: 'TestCo' });
        useAuthStore.getState().logout();
        expect(useAuthStore.getState().user).toBeNull();
    });
});
