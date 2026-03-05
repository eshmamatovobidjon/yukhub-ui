import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import type { FilterState } from '@/types';

interface SaveSearchDialogProps {
    open: boolean;
    onClose: () => void;
    onSave: (name: string, filters: FilterState) => void;
    filters: FilterState;
    loading?: boolean;
}

export function SaveSearchDialog({
    open,
    onClose,
    onSave,
    filters,
    loading,
}: SaveSearchDialogProps) {
    const { t } = useTranslation();
    const [name, setName] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (name.trim()) {
            onSave(name.trim(), filters);
            setName('');
        }
    };

    if (!open) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
            <div className="fixed inset-0 bg-black/40" onClick={onClose} />
            <div className="relative bg-white rounded-xl shadow-2xl p-6 w-full max-w-sm z-10">
                <h3 className="text-sm font-semibold text-gray-700 mb-3">
                    {t('savedSearches.save')}
                </h3>
                <form onSubmit={handleSubmit}>
                    <input
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder={t('savedSearches.namePlaceholder')}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 mb-3"
                        autoFocus
                    />
                    <div className="flex justify-end gap-2">
                        <button
                            type="button"
                            onClick={onClose}
                            className="px-3 py-1.5 text-sm text-gray-500 hover:text-gray-700 cursor-pointer"
                        >
                            {t('savedSearches.cancel')}
                        </button>
                        <button
                            type="submit"
                            disabled={!name.trim() || loading}
                            className="px-3 py-1.5 text-sm bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 cursor-pointer"
                        >
                            {t('savedSearches.confirmSave')}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
