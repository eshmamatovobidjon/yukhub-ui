import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import { Header } from '@/components/layout/Header';
import { useAuthStore } from '@/stores/authStore';
import { TestWrapper } from '../testUtils';

vi.mock('@/api/auth', () => ({
    login: vi.fn(),
    logout: vi.fn(),
}));

describe('Header', () => {
    it('renders app name', () => {
        render(
            <TestWrapper>
                <Header />
            </TestWrapper>
        );
        expect(screen.getByText('YukHub')).toBeInTheDocument();
    });

    it('renders language selector', () => {
        render(
            <TestWrapper>
                <Header />
            </TestWrapper>
        );
        expect(screen.getByText('RU')).toBeInTheDocument();
        expect(screen.getByText('EN')).toBeInTheDocument();
    });

    it('shows username when logged in', () => {
        useAuthStore
            .getState()
            .setUser({ username: 'admin', tenant_name: 'TestCo' });
        render(
            <TestWrapper>
                <Header />
            </TestWrapper>
        );
        expect(screen.getByText('admin')).toBeInTheDocument();
        useAuthStore.getState().logout();
    });

    it('shows logout button when logged in', () => {
        useAuthStore
            .getState()
            .setUser({ username: 'admin', tenant_name: 'TestCo' });
        render(
            <TestWrapper>
                <Header />
            </TestWrapper>
        );
        expect(screen.getByText('Sign Out')).toBeInTheDocument();
        useAuthStore.getState().logout();
    });
});
