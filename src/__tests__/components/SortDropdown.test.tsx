import { describe, it, expect, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import { SortDropdown } from '@/components/search/SortDropdown';
import { useFilterStore } from '@/stores/filterStore';
import { TestWrapper } from '../testUtils';

describe('SortDropdown', () => {
    beforeEach(() => {
        useFilterStore.getState().resetAll();
    });

    it('renders sort select', () => {
        render(
            <TestWrapper>
                <SortDropdown />
            </TestWrapper>
        );
        expect(screen.getByRole('combobox')).toBeInTheDocument();
    });

    it('shows all sort options', () => {
        render(
            <TestWrapper>
                <SortDropdown />
            </TestWrapper>
        );
        const options = screen.getAllByRole('option');
        expect(options).toHaveLength(5);
    });

    it('defaults to "Newest first"', () => {
        render(
            <TestWrapper>
                <SortDropdown />
            </TestWrapper>
        );
        expect(screen.getByDisplayValue('Newest first')).toBeInTheDocument();
    });

    it('changes sort option on select', async () => {
        const { default: userEvent } = await import('@testing-library/user-event');
        const user = userEvent.setup();
        render(
            <TestWrapper>
                <SortDropdown />
            </TestWrapper>
        );
        await user.selectOptions(screen.getByRole('combobox'), 'price_asc');
        expect(useFilterStore.getState().filters.sort).toBe('price_asc');
    });
});
