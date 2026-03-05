import { useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { AppLayout } from '@/components/layout/AppLayout';
import { Sidebar } from '@/components/layout/Sidebar';
import { FilterPanel } from '@/components/filters/FilterPanel';
import { ActiveFilterChips } from '@/components/filters/ActiveFilterChips';
import { SearchBar } from '@/components/search/SearchBar';
import { SortDropdown } from '@/components/search/SortDropdown';
import { CargoPostList } from '@/components/posts/CargoPostList';
import { NewPostsBanner } from '@/components/posts/NewPostsBanner';
import { SavedSearchesPanel } from '@/components/savedSearches/SavedSearchesPanel';
import { useNewPosts } from '@/hooks/useNewPosts';
import { useFilterStore, DEFAULT_FILTERS } from '@/stores/filterStore';
import type { FilterState, SortOption } from '@/types';

/**
 * Syncs filter store ↔ URL query string
 */
function useFilterUrlSync() {
    const [searchParams, setSearchParams] = useSearchParams();
    const { filters, applyFilters } = useFilterStore();

    // On mount: parse URL → store
    useEffect(() => {
        const parsed: Partial<FilterState> = {};

        const search = searchParams.get('search');
        if (search) parsed.search = search;

        const origin = searchParams.get('origin');
        if (origin) parsed.origin_regions = origin.split(',');

        const dest = searchParams.get('dest');
        if (dest) parsed.dest_regions = dest.split(',');

        const cargo = searchParams.get('cargo');
        if (cargo) parsed.cargo_types = cargo.split(',');

        const truck = searchParams.get('truck');
        if (truck) parsed.truck_types = truck.split(',');

        const dateFrom = searchParams.get('date_from');
        if (dateFrom) parsed.date_from = dateFrom;

        const dateTo = searchParams.get('date_to');
        if (dateTo) parsed.date_to = dateTo;

        const wMin = searchParams.get('weight_min');
        if (wMin) parsed.weight_min = Number(wMin);

        const wMax = searchParams.get('weight_max');
        if (wMax) parsed.weight_max = Number(wMax);

        const pMin = searchParams.get('price_min');
        if (pMin) parsed.price_min = Number(pMin);

        const pMax = searchParams.get('price_max');
        if (pMax) parsed.price_max = Number(pMax);

        const hasPhone = searchParams.get('has_phone');
        if (hasPhone === 'true') parsed.has_phone = true;

        const sort = searchParams.get('sort') as SortOption | null;
        if (sort) parsed.sort = sort;

        if (Object.keys(parsed).length > 0) {
            applyFilters({ ...DEFAULT_FILTERS, ...parsed });
        }
        // Run only on mount
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    // On filter change: store → URL
    useEffect(() => {
        const params = new URLSearchParams();

        if (filters.search) params.set('search', filters.search);
        if (filters.origin_regions.length > 0)
            params.set('origin', filters.origin_regions.join(','));
        if (filters.dest_regions.length > 0)
            params.set('dest', filters.dest_regions.join(','));
        if (filters.cargo_types.length > 0)
            params.set('cargo', filters.cargo_types.join(','));
        if (filters.truck_types.length > 0)
            params.set('truck', filters.truck_types.join(','));
        if (filters.date_from) params.set('date_from', filters.date_from);
        if (filters.date_to) params.set('date_to', filters.date_to);
        if (filters.weight_min !== null)
            params.set('weight_min', String(filters.weight_min));
        if (filters.weight_max !== null)
            params.set('weight_max', String(filters.weight_max));
        if (filters.price_min !== null)
            params.set('price_min', String(filters.price_min));
        if (filters.price_max !== null)
            params.set('price_max', String(filters.price_max));
        if (filters.has_phone) params.set('has_phone', 'true');
        if (filters.sort !== DEFAULT_FILTERS.sort)
            params.set('sort', filters.sort);

        setSearchParams(params, { replace: true });
    }, [filters, setSearchParams]);
}

export function DashboardPage() {
    useFilterUrlSync();
    const { count, refresh, dismiss } = useNewPosts();

    return (
        <AppLayout
            sidebar={
                <Sidebar
                    filterPanel={<FilterPanel />}
                    savedSearchesPanel={<SavedSearchesPanel />}
                />
            }
        >
            {/* Search bar + Sort */}
            <div className="flex gap-3 mb-3">
                <SearchBar />
                <SortDropdown />
            </div>

            {/* Active filter chips */}
            <ActiveFilterChips />

            {/* SSE new posts banner */}
            <NewPostsBanner count={count} onShow={refresh} onDismiss={dismiss} />

            {/* Cargo post list with infinite scroll */}
            <CargoPostList />
        </AppLayout>
    );
}
