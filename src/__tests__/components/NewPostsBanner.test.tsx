import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { NewPostsBanner } from '@/components/posts/NewPostsBanner';
import { TestWrapper } from '../testUtils';

describe('NewPostsBanner', () => {
    const onShow = vi.fn();
    const onDismiss = vi.fn();

    it('renders nothing when count is 0', () => {
        const { container } = render(
            <TestWrapper>
                <NewPostsBanner count={0} onShow={onShow} onDismiss={onDismiss} />
            </TestWrapper>
        );
        expect(container.firstChild).toBeNull();
    });

    it('renders banner with count when count > 0', () => {
        render(
            <TestWrapper>
                <NewPostsBanner count={3} onShow={onShow} onDismiss={onDismiss} />
            </TestWrapper>
        );
        expect(screen.getByText(/3 new posts/)).toBeInTheDocument();
    });

    it('renders Show button', () => {
        render(
            <TestWrapper>
                <NewPostsBanner count={1} onShow={onShow} onDismiss={onDismiss} />
            </TestWrapper>
        );
        expect(screen.getByText('Show')).toBeInTheDocument();
    });

    it('calls onShow when Show is clicked', async () => {
        const { default: userEvent } = await import('@testing-library/user-event');
        const user = userEvent.setup();
        render(
            <TestWrapper>
                <NewPostsBanner count={2} onShow={onShow} onDismiss={onDismiss} />
            </TestWrapper>
        );
        await user.click(screen.getByText('Show'));
        expect(onShow).toHaveBeenCalled();
    });

    it('calls onDismiss when ✕ is clicked', async () => {
        const { default: userEvent } = await import('@testing-library/user-event');
        const user = userEvent.setup();
        render(
            <TestWrapper>
                <NewPostsBanner count={2} onShow={onShow} onDismiss={onDismiss} />
            </TestWrapper>
        );
        await user.click(screen.getByLabelText('Dismiss'));
        expect(onDismiss).toHaveBeenCalled();
    });
});
