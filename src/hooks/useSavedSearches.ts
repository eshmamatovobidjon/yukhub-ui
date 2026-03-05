import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import {
    getSavedSearches,
    createSavedSearch,
    deleteSavedSearch,
} from '@/api/savedSearches';
import type { FilterState } from '@/types';

export function useSavedSearches() {
    return useQuery({
        queryKey: ['savedSearches'],
        queryFn: getSavedSearches,
        staleTime: Infinity,
    });
}

export function useCreateSavedSearch() {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: ({ name, filters }: { name: string; filters: FilterState }) =>
            createSavedSearch(name, filters),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['savedSearches'] });
        },
    });
}

export function useDeleteSavedSearch() {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: (id: number) => deleteSavedSearch(id),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['savedSearches'] });
        },
    });
}
