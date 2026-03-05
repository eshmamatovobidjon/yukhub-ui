import { useTranslation } from 'react-i18next';

export function EmptyState() {
    const { t } = useTranslation();
    return (
        <div className="text-center py-16">
            <div className="text-5xl mb-4">📦</div>
            <p className="text-lg text-gray-600 font-medium">{t('posts.empty')}</p>
            <p className="text-sm text-gray-400 mt-1">{t('posts.emptyHint')}</p>
        </div>
    );
}
