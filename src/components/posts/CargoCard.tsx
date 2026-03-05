import { useTranslation } from 'react-i18next';
import type { CargoPost } from '@/types';
import {
    formatDate,
    formatDateTime,
    formatWeight,
    formatPriceUsd,
    buildTelegramUrl,
} from '@/lib/formatters';

interface CargoCardProps {
    post: CargoPost;
    onOpenDetail: (post: CargoPost) => void;
}

export function CargoCard({ post, onOpenDetail }: CargoCardProps) {
    const { t } = useTranslation();
    const tgUrl = buildTelegramUrl(post.tg_group_name, post.tg_message_id);

    return (
        <div className="bg-white rounded-lg border border-gray-200 shadow-sm hover:shadow-md transition-shadow overflow-hidden">
            {/* Header: Origin → Destination + Date */}
            <div className="px-4 pt-4 pb-2">
                <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                        <div className="font-semibold text-gray-900 truncate">
                            <span>🏙 {post.origin_region ? t(`regions.${post.origin_region}`, post.origin_region) : '—'}</span>
                            <span className="mx-1">→</span>
                            <span>{post.dest_region ? t(`regions.${post.dest_region}`, post.dest_region) : '—'}</span>
                        </div>
                        <div className="text-xs text-gray-400 truncate">
                            {post.origin_raw ?? ''} → {post.dest_raw ?? ''}
                        </div>
                    </div>
                    <div className="text-xs text-gray-400 whitespace-nowrap flex-shrink-0">
                        📅 {formatDate(post.posted_at)}
                    </div>
                </div>
            </div>

            {/* Body: Cargo details */}
            <div className="px-4 py-2 space-y-1 text-sm text-gray-700 border-t border-gray-100">
                {post.cargo_type && (
                    <div>
                        📦 {t(`cargoTypes.${post.cargo_type}`, post.cargo_type)}
                        {post.cargo_weight_kg !== null && ` · ${formatWeight(post.cargo_weight_kg)}`}
                    </div>
                )}
                {post.truck_type && (
                    <div>
                        🚛 {t(`truckTypes.${post.truck_type}`, post.truck_type)}
                        {post.truck_tonnage !== null && ` · ${post.truck_tonnage} т`}
                    </div>
                )}
                {post.price_usd !== null && (
                    <div>
                        💰 {formatPriceUsd(post.price_usd)}
                        {post.price_raw && ` (${post.price_raw})`}
                    </div>
                )}
                {post.contact_phone && (
                    <div>
                        📞{' '}
                        <a
                            href={`tel:${post.contact_phone}`}
                            className="text-blue-600 hover:underline"
                        >
                            {post.contact_phone}
                        </a>
                    </div>
                )}
                {post.pickup_date && (
                    <div>📅 {t('posts.pickupDate')}: {formatDate(post.pickup_date)}</div>
                )}
            </div>

            {/* Footer: Group info + actions */}
            <div className="px-4 py-2 border-t border-gray-100 flex items-center justify-between text-xs text-gray-400">
                <div className="flex items-center gap-2">
                    <span>{post.tg_group_name}</span>
                    <span>·</span>
                    <span>{formatDateTime(post.posted_at)}</span>
                    {post.parse_confidence < 0.7 && (
                        <span title={t('posts.lowConfidence')} className="text-amber-500 cursor-help">
                            ⚠
                        </span>
                    )}
                </div>
                <div className="flex gap-2">
                    <button
                        onClick={() => onOpenDetail(post)}
                        className="px-2 py-1 text-blue-600 hover:bg-blue-50 rounded transition-colors cursor-pointer font-medium"
                    >
                        {t('posts.details')}
                    </button>
                    <a
                        href={tgUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-2 py-1 text-blue-600 hover:bg-blue-50 rounded transition-colors"
                    >
                        ➡ TG
                    </a>
                </div>
            </div>
        </div>
    );
}
