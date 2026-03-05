import { useTranslation } from 'react-i18next';
import { useFilterStore, DEFAULT_FILTERS } from '@/stores/filterStore';

interface ChipProps {
    label: string;
    onRemove: () => void;
}

function Chip({ label, onRemove }: ChipProps) {
    return (
        <span className="inline-flex items-center gap-1 bg-blue-50 text-blue-700 text-xs px-2 py-1 rounded-full">
            {label}
            <button
                onClick={onRemove}
                className="hover:text-blue-900 cursor-pointer"
                aria-label={`Remove ${label}`}
            >
                ✕
            </button>
        </span>
    );
}

export function ActiveFilterChips() {
    const { t } = useTranslation();
    const { filters, setFilter, resetAll } = useFilterStore();
    const chips: { label: string; onRemove: () => void }[] = [];

    // Origin regions
    for (const region of filters.origin_regions) {
        chips.push({
            label: `${t('filters.originRegion')}: ${t(`regions.${region}`, region)}`,
            onRemove: () =>
                setFilter(
                    'origin_regions',
                    filters.origin_regions.filter((r) => r !== region)
                ),
        });
    }

    // Destination regions
    for (const region of filters.dest_regions) {
        chips.push({
            label: `${t('filters.destRegion')}: ${t(`regions.${region}`, region)}`,
            onRemove: () =>
                setFilter(
                    'dest_regions',
                    filters.dest_regions.filter((r) => r !== region)
                ),
        });
    }

    // Cargo types
    for (const ct of filters.cargo_types) {
        chips.push({
            label: `${t('filters.cargoType')}: ${t(`cargoTypes.${ct}`, ct)}`,
            onRemove: () =>
                setFilter(
                    'cargo_types',
                    filters.cargo_types.filter((c) => c !== ct)
                ),
        });
    }

    // Truck types
    for (const tt of filters.truck_types) {
        chips.push({
            label: `${t('filters.truckType')}: ${t(`truckTypes.${tt}`, tt)}`,
            onRemove: () =>
                setFilter(
                    'truck_types',
                    filters.truck_types.filter((truck) => truck !== tt)
                ),
        });
    }

    // Date range
    if (filters.date_from || filters.date_to) {
        const from = filters.date_from ?? '...';
        const to = filters.date_to ?? '...';
        chips.push({
            label: `${t('filters.dateRange')}: ${from} — ${to}`,
            onRemove: () => {
                setFilter('date_from', null);
                setFilter('date_to', null);
            },
        });
    }

    // Weight range
    if (filters.weight_min !== null || filters.weight_max !== null) {
        const from = filters.weight_min ?? '...';
        const to = filters.weight_max ?? '...';
        chips.push({
            label: `${t('filters.weightRange')}: ${from}–${to}`,
            onRemove: () => {
                setFilter('weight_min', null);
                setFilter('weight_max', null);
            },
        });
    }

    // Price range
    if (filters.price_min !== null || filters.price_max !== null) {
        const from = filters.price_min ?? '...';
        const to = filters.price_max ?? '...';
        chips.push({
            label: `${t('filters.priceRange')}: ${from}–${to} $`,
            onRemove: () => {
                setFilter('price_min', null);
                setFilter('price_max', null);
            },
        });
    }

    // Has phone
    if (filters.has_phone) {
        chips.push({
            label: t('filters.hasPhone'),
            onRemove: () => setFilter('has_phone', false),
        });
    }

    // Search text
    if (filters.search) {
        chips.push({
            label: `"${filters.search}"`,
            onRemove: () => setFilter('search', ''),
        });
    }

    // Sort (show only if not default)
    if (filters.sort !== DEFAULT_FILTERS.sort) {
        chips.push({
            label: `${t('sort.label')}: ${t(`sort.${filters.sort}`)}`,
            onRemove: () => setFilter('sort', DEFAULT_FILTERS.sort),
        });
    }

    if (chips.length === 0) return null;

    return (
        <div className="flex flex-wrap items-center gap-2 mb-3">
            {chips.map((chip, i) => (
                <Chip key={i} label={chip.label} onRemove={chip.onRemove} />
            ))}
            <button
                onClick={resetAll}
                className="text-xs text-blue-600 hover:underline cursor-pointer ml-1"
            >
                {t('filters.clearAll')}
            </button>
        </div>
    );
}
