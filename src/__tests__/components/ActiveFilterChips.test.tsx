import { describe, it, expect, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import { ActiveFilterChips } from '@/components/filters/ActiveFilterChips';
import { useFilterStore } from '@/stores/filterStore';
import { TestWrapper } from '../testUtils';

describe('ActiveFilterChips', () => {
    beforeEach(() => {
        useFilterStore.getState().resetAll();
    });

    it('renders nothing when no filters are active', () => {
        const { container } = render(
            <TestWrapper>
                <ActiveFilterChips />
            </TestWrapper>
        );
        expect(container.firstChild).toBeNull();
    });

    it('renders chip for origin region', () => {
        useFilterStore.getState().setFilter('origin_regions', ['Tashkent']);
        render(
            <TestWrapper>
                <ActiveFilterChips />
            </TestWrapper>
        );
        expect(screen.getByText(/Origin region.*Tashkent/)).toBeInTheDocument();
    });

    it('renders chip for search text', () => {
        useFilterStore.getState().setFilter('search', 'potatoes');
        render(
            <TestWrapper>
                <ActiveFilterChips />
            </TestWrapper>
        );
        expect(screen.getByText('"potatoes"')).toBeInTheDocument();
    });

    it('renders chip for has_phone', () => {
        useFilterStore.getState().setFilter('has_phone', true);
        render(
            <TestWrapper>
                <ActiveFilterChips />
            </TestWrapper>
        );
        expect(screen.getByText('Has phone number')).toBeInTheDocument();
    });

    it('renders Clear all button when filters are active', () => {
        useFilterStore.getState().setFilter('has_phone', true);
        render(
            <TestWrapper>
                <ActiveFilterChips />
            </TestWrapper>
        );
        expect(screen.getByText('Clear all')).toBeInTheDocument();
    });

    it('removes chip on ✕ click', async () => {
        const { default: userEvent } = await import('@testing-library/user-event');
        const user = userEvent.setup();
        useFilterStore.getState().setFilter('has_phone', true);
        render(
            <TestWrapper>
                <ActiveFilterChips />
            </TestWrapper>
        );
        const removeButton = screen.getByLabelText('Remove Has phone number');
        await user.click(removeButton);
        expect(useFilterStore.getState().filters.has_phone).toBe(false);
    });

    it('renders chip for cargo types', () => {
        useFilterStore.getState().setFilter('cargo_types', ['chips']);
        render(
            <TestWrapper>
                <ActiveFilterChips />
            </TestWrapper>
        );
        expect(screen.getByText(/Cargo type.*Chips/)).toBeInTheDocument();
    });

    it('renders chip for weight range', () => {
        useFilterStore.getState().setFilter('weight_min', 1000);
        useFilterStore.getState().setFilter('weight_max', 5000);
        render(
            <TestWrapper>
                <ActiveFilterChips />
            </TestWrapper>
        );
        expect(screen.getByText(/Cargo weight.*1000–5000/)).toBeInTheDocument();
    });

    it('renders chip for price range', () => {
        useFilterStore.getState().setFilter('price_min', 100);
        useFilterStore.getState().setFilter('price_max', 500);
        render(
            <TestWrapper>
                <ActiveFilterChips />
            </TestWrapper>
        );
        expect(screen.getByText(/Price.*100–500/)).toBeInTheDocument();
    });
});
