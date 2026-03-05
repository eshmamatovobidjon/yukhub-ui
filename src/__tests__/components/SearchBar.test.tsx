import { describe, it, expect, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import { SearchBar } from '@/components/search/SearchBar';
import { useFilterStore } from '@/stores/filterStore';
import { TestWrapper } from '../testUtils';

describe('SearchBar', () => {
    beforeEach(() => {
        useFilterStore.getState().resetAll();
    });

    it('renders search input', () => {
        render(
            <TestWrapper>
                <SearchBar />
            </TestWrapper>
        );
        expect(screen.getByLabelText('Search')).toBeInTheDocument();
    });

    it('shows current search value from store', () => {
        useFilterStore.getState().setFilter('search', 'test query');
        render(
            <TestWrapper>
                <SearchBar />
            </TestWrapper>
        );
        expect(screen.getByDisplayValue('test query')).toBeInTheDocument();
    });

    it('updates input value on type', async () => {
        const { default: userEvent } = await import('@testing-library/user-event');
        const user = userEvent.setup();
        render(
            <TestWrapper>
                <SearchBar />
            </TestWrapper>
        );
        const input = screen.getByLabelText('Search');
        await user.type(input, 'hello');
        expect(input).toHaveValue('hello');
    });
});
