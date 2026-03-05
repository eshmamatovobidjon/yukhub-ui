import { create } from 'zustand';
import type { FilterState } from '@/types';

export const DEFAULT_FILTERS: FilterState = {
    search: '',
    origin_regions: [],
    dest_regions: [],
    cargo_types: [],
    truck_types: [],
    date_from: null,
    date_to: null,
    weight_min: null,
    weight_max: null,
    price_min: null,
    price_max: null,
    has_phone: false,
    sort: 'posted_at_desc',
};

interface FilterStore {
    filters: FilterState;
    setFilter: <K extends keyof FilterState>(key: K, value: FilterState[K]) => void;
    applyFilters: (filters: FilterState) => void;
    resetAll: () => void;
}

export const useFilterStore = create<FilterStore>((set) => ({
    filters: { ...DEFAULT_FILTERS },
    setFilter: (key, value) =>
        set((s) => ({ filters: { ...s.filters, [key]: value } })),
    applyFilters: (filters) => set({ filters }),
    resetAll: () => set({ filters: { ...DEFAULT_FILTERS } }),
}));
