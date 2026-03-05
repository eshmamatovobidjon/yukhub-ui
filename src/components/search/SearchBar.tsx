import { useState, useCallback, useRef, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { useFilterStore } from '@/stores/filterStore';

export function SearchBar() {
    const { t } = useTranslation();
    const { filters, setFilter } = useFilterStore();
    const [localValue, setLocalValue] = useState(filters.search);
    const debounceRef = useRef<ReturnType<typeof setTimeout>>(undefined);

    // Sync from store when filters reset
    useEffect(() => {
        setLocalValue(filters.search);
    }, [filters.search]);

    useEffect(() => {
        return () => {
            if (debounceRef.current) clearTimeout(debounceRef.current);
        };
    }, []);

    const handleChange = useCallback(
        (value: string) => {
            setLocalValue(value);
            if (debounceRef.current) clearTimeout(debounceRef.current);
            debounceRef.current = setTimeout(() => {
                setFilter('search', value);
            }, 300);
        },
        [setFilter]
    );

    return (
        <div className="relative flex-1">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm">
                🔍
            </span>
            <input
                type="text"
                value={localValue}
                onChange={(e) => handleChange(e.target.value)}
                placeholder={t('filters.title') + '...'}
                className="w-full pl-9 pr-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                aria-label="Search"
            />
        </div>
    );
}
