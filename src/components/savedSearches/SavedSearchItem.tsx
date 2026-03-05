import { useTranslation } from 'react-i18next';
import type { SavedSearch } from '@/types';

interface SavedSearchItemProps {
    search: SavedSearch;
    onApply: (search: SavedSearch) => void;
    onDelete: (id: number) => void;
}

export function SavedSearchItem({ search, onApply, onDelete }: SavedSearchItemProps) {
    const { t } = useTranslation();
    return (
        <div className="flex items-center justify-between group py-1.5">
            <button
                onClick={() => onApply(search)}
                className="text-sm text-gray-700 hover:text-blue-600 truncate cursor-pointer text-left flex-1 min-w-0"
                title={search.name}
            >
                {search.name}
            </button>
            <button
                onClick={() => onDelete(search.id)}
                className="text-xs text-gray-400 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer flex-shrink-0 ml-2"
                aria-label={`${t('savedSearches.delete')} ${search.name}`}
            >
                ✕
            </button>
        </div>
    );
}
