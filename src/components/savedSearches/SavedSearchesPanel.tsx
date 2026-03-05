import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useFilterStore } from '@/stores/filterStore';
import {
    useSavedSearches,
    useCreateSavedSearch,
    useDeleteSavedSearch,
} from '@/hooks/useSavedSearches';
import { SavedSearchItem } from './SavedSearchItem';
import { SaveSearchDialog } from './SaveSearchDialog';
import type { SavedSearch } from '@/types';

const MAX_SAVED_SEARCHES = 20;

export function SavedSearchesPanel() {
    const { t } = useTranslation();
    const { data: searches, isLoading } = useSavedSearches();
    const createMutation = useCreateSavedSearch();
    const deleteMutation = useDeleteSavedSearch();
    const { filters, applyFilters } = useFilterStore();
    const [dialogOpen, setDialogOpen] = useState(false);

    const handleApply = (search: SavedSearch) => {
        applyFilters(search.filters);
    };

    const handleDelete = (id: number) => {
        deleteMutation.mutate(id);
    };

    const handleSave = (name: string) => {
        createMutation.mutate(
            { name, filters },
            { onSuccess: () => setDialogOpen(false) }
        );
    };

    const atLimit = (searches?.length ?? 0) >= MAX_SAVED_SEARCHES;

    return (
        <div>
            <div className="flex items-center justify-between mb-2">
                <h2 className="text-sm font-semibold text-gray-700">
                    {t('savedSearches.title')}
                </h2>
                <button
                    onClick={() => setDialogOpen(true)}
                    disabled={atLimit}
                    className="text-xs text-blue-600 hover:underline cursor-pointer disabled:text-gray-400 disabled:cursor-not-allowed"
                    title={atLimit ? t('savedSearches.maxReached') : undefined}
                >
                    + {t('savedSearches.save')}
                </button>
            </div>

            {isLoading && (
                <div className="text-xs text-gray-400">{t('posts.loading')}</div>
            )}

            {!isLoading && (!searches || searches.length === 0) && (
                <p className="text-xs text-gray-400">{t('savedSearches.empty')}</p>
            )}

            {searches && searches.length > 0 && (
                <div className="space-y-0.5">
                    {searches.map((s) => (
                        <SavedSearchItem
                            key={s.id}
                            search={s}
                            onApply={handleApply}
                            onDelete={handleDelete}
                        />
                    ))}
                </div>
            )}

            <SaveSearchDialog
                open={dialogOpen}
                onClose={() => setDialogOpen(false)}
                onSave={handleSave}
                filters={filters}
                loading={createMutation.isPending}
            />
        </div>
    );
}
