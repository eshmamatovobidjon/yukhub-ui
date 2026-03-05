import { useTranslation } from 'react-i18next';

interface WeightRangeProps {
    min: number | null;
    max: number | null;
    onMinChange: (v: number | null) => void;
    onMaxChange: (v: number | null) => void;
}

export function WeightRange({
    min,
    max,
    onMinChange,
    onMaxChange,
}: WeightRangeProps) {
    const { t } = useTranslation();
    return (
        <div>
            <label className="block text-xs font-medium text-gray-500 mb-1">
                {t('filters.weightRange')}
            </label>
            <div className="flex gap-2">
                <input
                    type="number"
                    placeholder={t('filters.from')}
                    value={min ?? ''}
                    onChange={(e) =>
                        onMinChange(e.target.value ? Number(e.target.value) : null)
                    }
                    min={0}
                    className="flex-1 px-2 py-1.5 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    aria-label={t('filters.weightMin')}
                />
                <input
                    type="number"
                    placeholder={t('filters.to')}
                    value={max ?? ''}
                    onChange={(e) =>
                        onMaxChange(e.target.value ? Number(e.target.value) : null)
                    }
                    min={0}
                    className="flex-1 px-2 py-1.5 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    aria-label={t('filters.weightMax')}
                />
            </div>
        </div>
    );
}
