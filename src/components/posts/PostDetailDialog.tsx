import { useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import type { CargoPost } from '@/types';
import {
    formatDate,
    formatDateTime,
    formatWeight,
    formatVolume,
    formatPriceUsd,
    buildTelegramUrl,
} from '@/lib/formatters';

interface PostDetailDialogProps {
    post: CargoPost | null;
    open: boolean;
    onClose: () => void;
}

export function PostDetailDialog({ post, open, onClose }: PostDetailDialogProps) {
    const { t } = useTranslation();
    const dialogRef = useRef<HTMLDialogElement>(null);

    useEffect(() => {
        const dialog = dialogRef.current;
        if (!dialog) return;
        if (open) {
            dialog.showModal();
        } else {
            dialog.close();
        }
    }, [open]);

    useEffect(() => {
        const dialog = dialogRef.current;
        if (!dialog) return;
        const handleClose = () => onClose();
        dialog.addEventListener('close', handleClose);
        return () => dialog.removeEventListener('close', handleClose);
    }, [onClose]);

    if (!post) return null;

    const tgUrl = buildTelegramUrl(post.tg_group_name, post.tg_message_id);

    const fields = [
        { label: t('posts.origin'), value: `${post.origin_raw ?? '—'} (${post.origin_region ? t(`regions.${post.origin_region}`, post.origin_region) : '—'})` },
        { label: t('posts.destination'), value: `${post.dest_raw ?? '—'} (${post.dest_region ? t(`regions.${post.dest_region}`, post.dest_region) : '—'})` },
        { label: t('posts.cargoType'), value: post.cargo_type ? t(`cargoTypes.${post.cargo_type}`, post.cargo_type) : '—' },
        { label: t('posts.weight'), value: formatWeight(post.cargo_weight_kg) },
        { label: t('posts.volume'), value: formatVolume(post.cargo_volume_m3) },
        { label: t('posts.truckType'), value: post.truck_type ? t(`truckTypes.${post.truck_type}`, post.truck_type) : '—' },
        { label: t('posts.tonnage'), value: post.truck_tonnage !== null ? `${post.truck_tonnage} т` : '—' },
        { label: t('posts.pickupDate'), value: formatDate(post.pickup_date) },
        { label: t('posts.phone'), value: post.contact_phone ?? '—', isPhone: true },
        { label: t('posts.price'), value: post.price_usd !== null ? `${formatPriceUsd(post.price_usd)}${post.price_raw ? ` (${post.price_raw})` : ''}` : '—' },
        { label: t('posts.group'), value: post.tg_group_name },
        { label: t('posts.postedAt'), value: formatDateTime(post.posted_at) },
    ];

    return (
        <dialog
            ref={dialogRef}
            className="backdrop:bg-black/50 bg-white rounded-xl shadow-2xl p-0 w-full max-w-2xl max-h-[90vh] overflow-hidden"
        >
            <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200">
                <h2 className="text-lg font-semibold text-gray-900">
                    {post.origin_region ? t(`regions.${post.origin_region}`, post.origin_region) : '—'} →{' '}
                    {post.dest_region ? t(`regions.${post.dest_region}`, post.dest_region) : '—'}
                </h2>
                <button
                    onClick={onClose}
                    className="text-gray-400 hover:text-gray-600 text-xl cursor-pointer p-1"
                    aria-label="Close"
                >
                    ✕
                </button>
            </div>

            <div className="px-6 py-4 overflow-y-auto max-h-[calc(90vh-140px)]">
                {/* Detail grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
                    {fields.map((field) => (
                        <div key={field.label}>
                            <dt className="text-xs text-gray-400 uppercase tracking-wide">
                                {field.label}
                            </dt>
                            <dd className="text-sm text-gray-900 mt-0.5">
                                {'isPhone' in field && field.isPhone && field.value !== '—' ? (
                                    <a href={`tel:${field.value}`} className="text-blue-600 hover:underline">
                                        {field.value}
                                    </a>
                                ) : (
                                    field.value
                                )}
                            </dd>
                        </div>
                    ))}
                </div>

                {/* Original message */}
                <div>
                    <h3 className="text-sm font-medium text-gray-700 mb-2">
                        {t('posts.originalMessage')}
                    </h3>
                    <div className="bg-gray-50 border border-gray-200 rounded-lg p-4 font-mono text-sm text-gray-800 whitespace-pre-wrap break-words max-h-60 overflow-y-auto">
                        {post.original_text}
                    </div>
                </div>
            </div>

            {/* Footer with Telegram button */}
            <div className="px-6 py-4 border-t border-gray-200 flex justify-end">
                <a
                    href={tgUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors font-medium text-sm"
                >
                    {t('posts.openTelegram')}
                </a>
            </div>
        </dialog>
    );
}
