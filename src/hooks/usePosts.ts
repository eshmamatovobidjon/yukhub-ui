import { useInfiniteQuery } from '@tanstack/react-query';
import { getPosts } from '@/api/posts';
import type { FilterState } from '@/types';

export function usePosts(filters: FilterState) {
    return useInfiniteQuery({
        queryKey: ['posts', filters],
        queryFn: ({ pageParam = 1 }) => getPosts(filters, pageParam as number),
        getNextPageParam: (lastPage) =>
            lastPage.has_next ? lastPage.page + 1 : undefined,
        initialPageParam: 1,
        staleTime: 60_000,
        refetchOnWindowFocus: false,
    });
}
