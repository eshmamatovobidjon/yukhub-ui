import { useCallback, useRef, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { useFilterStore } from '@/stores/filterStore';
import { MultiSelect } from './MultiSelect';
import { DateRangePicker } from './DateRangePicker';
import { WeightRange } from './WeightRange';
import { PriceRange } from './PriceRange';
import { UZ_REGIONS, CARGO_TYPES, TRUCK_TYPES } from '@/lib/constants';

export function FilterPanel() {
    const { t } = useTranslation();
    const { filters, setFilter, resetAll } = useFilterStore();
    const debounceRef = useRef<ReturnType<typeof setTimeout>>(undefined);

    // Cleanup debounce on unmount
    useEffect(() => {
        return () => {
            if (debounceRef.current) clearTimeout(debounceRef.current);
        };
    }, []);

    const debouncedSetFilter = useCallback(
        <K extends keyof typeof filters>(key: K, value: (typeof filters)[K]) => {
            if (debounceRef.current) clearTimeout(debounceRef.current);
            debounceRef.current = setTimeout(() => {
                setFilter(key, value);
            }, 300);
        },
        [setFilter]
    );

    return (
        <div className="space-y-4">
            <div className="flex items-center justify-between">
                <h2 className="text-sm font-semibold text-gray-700">
                    {t('filters.title')}
                </h2>
                <button
                    onClick={resetAll}
                    className="text-xs text-blue-600 hover:underline cursor-pointer"
                >
                    {t('filters.clearAll')}
                </button>
            </div>

            <MultiSelect
                label={t('filters.originRegion')}
                options={[...UZ_REGIONS]}
                selected={filters.origin_regions}
                onChange={(v) => setFilter('origin_regions', v)}
                translateKey="regions"
            />

            <MultiSelect
                label={t('filters.destRegion')}
                options={[...UZ_REGIONS]}
                selected={filters.dest_regions}
                onChange={(v) => setFilter('dest_regions', v)}
                translateKey="regions"
            />

            <MultiSelect
                label={t('filters.cargoType')}
                options={[...CARGO_TYPES]}
                selected={filters.cargo_types}
                onChange={(v) => setFilter('cargo_types', v)}
                translateKey="cargoTypes"
            />

            <MultiSelect
                label={t('filters.truckType')}
                options={[...TRUCK_TYPES]}
                selected={filters.truck_types}
                onChange={(v) => setFilter('truck_types', v)}
                translateKey="truckTypes"
            />

            <DateRangePicker
                dateFrom={filters.date_from}
                dateTo={filters.date_to}
                onDateFromChange={(v) => setFilter('date_from', v)}
                onDateToChange={(v) => setFilter('date_to', v)}
            />

            <WeightRange
                min={filters.weight_min}
                max={filters.weight_max}
                onMinChange={(v) => debouncedSetFilter('weight_min', v)}
                onMaxChange={(v) => debouncedSetFilter('weight_max', v)}
            />

            <PriceRange
                min={filters.price_min}
                max={filters.price_max}
                onMinChange={(v) => debouncedSetFilter('price_min', v)}
                onMaxChange={(v) => debouncedSetFilter('price_max', v)}
            />

            <div className="flex items-center gap-2">
                <input
                    id="hasPhone"
                    type="checkbox"
                    checked={filters.has_phone}
                    onChange={(e) => setFilter('has_phone', e.target.checked)}
                    className="rounded"
                />
                <label htmlFor="hasPhone" className="text-sm text-gray-700 cursor-pointer">
                    {t('filters.hasPhone')}
                </label>
            </div>
        </div>
    );
}
