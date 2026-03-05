import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import { LoginForm } from '@/components/auth/LoginForm';
import { TestWrapper } from '../testUtils';

// Mock the API
vi.mock('@/api/auth', () => ({
    login: vi.fn(),
    logout: vi.fn(),
}));

describe('LoginForm', () => {
    it('renders username and password fields', () => {
        render(
            <TestWrapper>
                <LoginForm />
            </TestWrapper>
        );
        expect(screen.getByLabelText('Username')).toBeInTheDocument();
        expect(screen.getByLabelText('Password')).toBeInTheDocument();
    });

    it('renders submit button', () => {
        render(
            <TestWrapper>
                <LoginForm />
            </TestWrapper>
        );
        expect(
            screen.getByRole('button', { name: 'Sign In' })
        ).toBeInTheDocument();
    });

    it('has correct input types', () => {
        render(
            <TestWrapper>
                <LoginForm />
            </TestWrapper>
        );
        expect(screen.getByLabelText('Username')).toHaveAttribute('type', 'text');
        expect(screen.getByLabelText('Password')).toHaveAttribute(
            'type',
            'password'
        );
    });

    it('shows error on failed login', async () => {
        const { login } = await import('@/api/auth');
        (login as ReturnType<typeof vi.fn>).mockRejectedValue(new Error('401'));

        const { default: userEvent } = await import('@testing-library/user-event');
        const user = userEvent.setup();

        render(
            <TestWrapper>
                <LoginForm />
            </TestWrapper>
        );

        await user.type(screen.getByLabelText('Username'), 'test');
        await user.type(screen.getByLabelText('Password'), 'wrong');
        await user.click(screen.getByRole('button', { name: 'Sign In' }));

        expect(
            await screen.findByText('Invalid username or password')
        ).toBeInTheDocument();
    });
});
