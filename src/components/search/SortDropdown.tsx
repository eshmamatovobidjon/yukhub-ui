import { useTranslation } from 'react-i18next';
import { useFilterStore } from '@/stores/filterStore';
import { SORT_OPTIONS } from '@/lib/constants';
import type { SortOption } from '@/types';

export function SortDropdown() {
    const { t } = useTranslation();
    const { filters, setFilter } = useFilterStore();

    return (
        <div className="flex items-center gap-2">
            <label htmlFor="sort-select" className="text-sm text-gray-500 whitespace-nowrap hidden sm:inline">
                {t('sort.label')}:
            </label>
            <select
                id="sort-select"
                value={filters.sort}
                onChange={(e) => setFilter('sort', e.target.value as SortOption)}
                className="px-3 py-2 border border-gray-300 rounded-lg text-sm bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 cursor-pointer"
            >
                {SORT_OPTIONS.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                        {t(opt.labelKey)}
                    </option>
                ))}
            </select>
        </div>
    );
}
