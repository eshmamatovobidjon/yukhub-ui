import { useTranslation } from 'react-i18next';

interface NewPostsBannerProps {
    count: number;
    onShow: () => void;
    onDismiss: () => void;
}

export function NewPostsBanner({ count, onShow, onDismiss }: NewPostsBannerProps) {
    const { t } = useTranslation();
    if (count === 0) return null;

    return (
        <div
            className="flex items-center justify-between bg-blue-50 border border-blue-200 rounded-lg px-4 py-2 mb-3 text-sm"
            role="status"
        >
            <span className="text-blue-800">
                🔔 {t('posts.newPosts', { count })}
            </span>
            <div className="flex gap-2">
                <button
                    onClick={onShow}
                    className="font-medium text-blue-600 hover:underline cursor-pointer"
                >
                    {t('posts.showNew')}
                </button>
                <button
                    onClick={onDismiss}
                    className="text-gray-400 hover:text-gray-600 cursor-pointer"
                    aria-label="Dismiss"
                >
                    ✕
                </button>
            </div>
        </div>
    );
}
