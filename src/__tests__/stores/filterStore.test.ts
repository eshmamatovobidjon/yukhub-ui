import { describe, it, expect, beforeEach } from 'vitest';
import { useFilterStore, DEFAULT_FILTERS } from '@/stores/filterStore';

describe('filterStore', () => {
    beforeEach(() => {
        useFilterStore.getState().resetAll();
    });

    it('has correct default filters', () => {
        const { filters } = useFilterStore.getState();
        expect(filters).toEqual(DEFAULT_FILTERS);
        expect(filters.sort).toBe('posted_at_desc');
        expect(filters.search).toBe('');
        expect(filters.origin_regions).toEqual([]);
        expect(filters.has_phone).toBe(false);
    });

    it('setFilter updates a single field', () => {
        useFilterStore.getState().setFilter('search', 'test query');
        expect(useFilterStore.getState().filters.search).toBe('test query');
        // Other fields unchanged
        expect(useFilterStore.getState().filters.sort).toBe('posted_at_desc');
    });

    it('setFilter updates array fields', () => {
        useFilterStore
            .getState()
            .setFilter('origin_regions', ['Tashkent', 'Samarkand']);
        expect(useFilterStore.getState().filters.origin_regions).toEqual([
            'Tashkent',
            'Samarkand',
        ]);
    });

    it('applyFilters replaces all filters', () => {
        const newFilters = {
            ...DEFAULT_FILTERS,
            search: 'potatoes',
            origin_regions: ['Bukhara'],
            sort: 'price_asc' as const,
        };
        useFilterStore.getState().applyFilters(newFilters);
        expect(useFilterStore.getState().filters).toEqual(newFilters);
    });

    it('resetAll restores default filters', () => {
        useFilterStore.getState().setFilter('search', 'hello');
        useFilterStore
            .getState()
            .setFilter('origin_regions', ['Tashkent']);
        useFilterStore.getState().setFilter('has_phone', true);

        useFilterStore.getState().resetAll();
        expect(useFilterStore.getState().filters).toEqual(DEFAULT_FILTERS);
    });
});
