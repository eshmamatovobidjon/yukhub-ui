import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { EmptyState } from '@/components/posts/EmptyState';
import { TestWrapper } from '../testUtils';

describe('EmptyState', () => {
    it('renders empty state message', () => {
        render(
            <TestWrapper>
                <EmptyState />
            </TestWrapper>
        );
        expect(screen.getByText('No posts found')).toBeInTheDocument();
        expect(
            screen.getByText('Try changing your filters or search query')
        ).toBeInTheDocument();
    });

    it('renders the box emoji', () => {
        render(
            <TestWrapper>
                <EmptyState />
            </TestWrapper>
        );
        expect(screen.getByText('📦')).toBeInTheDocument();
    });
});
