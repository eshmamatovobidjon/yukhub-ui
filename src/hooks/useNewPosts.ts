import { useState, useEffect, useRef, useCallback } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { useFilterStore } from '@/stores/filterStore';
import type { CargoPost, FilterState } from '@/types';

function postMatchesFilters(post: CargoPost, filters: FilterState): boolean {
    if (
        filters.origin_regions.length > 0 &&
        !filters.origin_regions.includes(post.origin_region ?? '')
    )
        return false;
    if (
        filters.dest_regions.length > 0 &&
        !filters.dest_regions.includes(post.dest_region ?? '')
    )
        return false;
    if (
        filters.cargo_types.length > 0 &&
        !filters.cargo_types.includes(post.cargo_type ?? '')
    )
        return false;
    if (
        filters.truck_types.length > 0 &&
        !filters.truck_types.includes(post.truck_type ?? '')
    )
        return false;
    if (filters.has_phone && !post.contact_phone) return false;
    return true;
}

export function useNewPosts() {
    const [count, setCount] = useState(0);
    const queryClient = useQueryClient();
    const { filters } = useFilterStore();
    const filtersRef = useRef(filters);
    filtersRef.current = filters;

    useEffect(() => {
        const apiUrl = import.meta.env.VITE_API_URL;
        const es = new EventSource(`${apiUrl}/api/v1/posts/stream`, {
            withCredentials: true,
        });

        es.addEventListener('new_post', (e: MessageEvent) => {
            try {
                const post: CargoPost = JSON.parse(e.data);
                if (postMatchesFilters(post, filtersRef.current)) {
                    setCount((n) => n + 1);
                }
            } catch {
                // malformed event — ignore
            }
        });

        return () => es.close();
    }, []);

    const refresh = useCallback(() => {
        setCount(0);
        queryClient.invalidateQueries({ queryKey: ['posts'] });
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }, [queryClient]);

    const dismiss = useCallback(() => setCount(0), []);

    return { count, refresh, dismiss };
}
