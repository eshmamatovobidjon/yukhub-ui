import { useEffect, useRef, useCallback, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useFilterStore } from '@/stores/filterStore';
import { usePosts } from '@/hooks/usePosts';
import { CargoCard } from './CargoCard';
import { PostDetailDialog } from './PostDetailDialog';
import { EmptyState } from './EmptyState';
import type { CargoPost } from '@/types';

export function CargoPostList() {
    const { t } = useTranslation();
    const { filters } = useFilterStore();
    const {
        data,
        fetchNextPage,
        hasNextPage,
        isFetchingNextPage,
        isLoading,
        isError,
    } = usePosts(filters);

    const [selectedPost, setSelectedPost] = useState<CargoPost | null>(null);
    const loadMoreRef = useRef<HTMLDivElement>(null);

    // Infinite scroll observer
    const handleObserver = useCallback(
        (entries: IntersectionObserverEntry[]) => {
            const first = entries[0];
            if (first?.isIntersecting && hasNextPage && !isFetchingNextPage) {
                fetchNextPage();
            }
        },
        [fetchNextPage, hasNextPage, isFetchingNextPage]
    );

    useEffect(() => {
        const observer = new IntersectionObserver(handleObserver, {
            rootMargin: '200px',
        });
        const el = loadMoreRef.current;
        if (el) observer.observe(el);
        return () => {
            if (el) observer.unobserve(el);
        };
    }, [handleObserver]);

    const allPosts = data?.pages.flatMap((p) => p.items) ?? [];
    const total = data?.pages[0]?.total ?? 0;

    if (isLoading) {
        return (
            <div className="space-y-4">
                {Array.from({ length: 6 }).map((_, i) => (
                    <div
                        key={i}
                        className="bg-white rounded-lg border border-gray-200 h-40 animate-pulse"
                    />
                ))}
            </div>
        );
    }

    if (isError) {
        return (
            <div className="text-center py-12">
                <p className="text-red-500">{t('errors.serverError')}</p>
            </div>
        );
    }

    if (allPosts.length === 0) {
        return <EmptyState />;
    }

    return (
        <>
            <div className="mb-4 text-sm text-gray-500">
                {t('posts.total', { count: total })}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {allPosts.map((post) => (
                    <CargoCard
                        key={post.id}
                        post={post}
                        onOpenDetail={setSelectedPost}
                    />
                ))}
            </div>

            {/* Infinite scroll sentinel */}
            <div ref={loadMoreRef} className="py-4 text-center">
                {isFetchingNextPage && (
                    <div className="text-gray-400 text-sm">{t('posts.loading')}</div>
                )}
            </div>

            {/* Detail dialog */}
            <PostDetailDialog
                post={selectedPost}
                open={selectedPost !== null}
                onClose={() => setSelectedPost(null)}
            />
        </>
    );
}
