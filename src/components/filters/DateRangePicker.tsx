import { useTranslation } from 'react-i18next';

interface DateRangePickerProps {
    dateFrom: string | null;
    dateTo: string | null;
    onDateFromChange: (v: string | null) => void;
    onDateToChange: (v: string | null) => void;
}

export function DateRangePicker({
    dateFrom,
    dateTo,
    onDateFromChange,
    onDateToChange,
}: DateRangePickerProps) {
    const { t } = useTranslation();
    return (
        <div>
            <label className="block text-xs font-medium text-gray-500 mb-1">
                {t('filters.dateRange')}
            </label>
            <div className="flex gap-2">
                <input
                    type="date"
                    value={dateFrom ?? ''}
                    onChange={(e) =>
                        onDateFromChange(e.target.value || null)
                    }
                    className="flex-1 px-2 py-1.5 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    aria-label={t('filters.dateFrom')}
                />
                <input
                    type="date"
                    value={dateTo ?? ''}
                    onChange={(e) =>
                        onDateToChange(e.target.value || null)
                    }
                    className="flex-1 px-2 py-1.5 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    aria-label={t('filters.dateTo')}
                />
            </div>
        </div>
    );
}
