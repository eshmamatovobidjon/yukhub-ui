/**
 * Format a date string to DD.MM.YYYY
 */
export function formatDate(dateStr: string | null): string {
    if (!dateStr) return '—';
    const d = new Date(dateStr);
    if (isNaN(d.getTime())) return '—';
    const day = String(d.getDate()).padStart(2, '0');
    const month = String(d.getMonth() + 1).padStart(2, '0');
    const year = d.getFullYear();
    return `${day}.${month}.${year}`;
}

/**
 * Format a datetime string to DD.MM.YYYY HH:mm
 */
export function formatDateTime(dateStr: string | null): string {
    if (!dateStr) return '—';
    const d = new Date(dateStr);
    if (isNaN(d.getTime())) return '—';
    const day = String(d.getDate()).padStart(2, '0');
    const month = String(d.getMonth() + 1).padStart(2, '0');
    const year = d.getFullYear();
    const hours = String(d.getHours()).padStart(2, '0');
    const minutes = String(d.getMinutes()).padStart(2, '0');
    return `${day}.${month}.${year} ${hours}:${minutes}`;
}

/**
 * Format a number with space as thousands separator
 * e.g. 3000 → "3 000"
 */
export function formatNumber(num: number | null): string {
    if (num === null || num === undefined) return '—';
    return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
}

/**
 * Format weight in kg
 * e.g. 3000 → "3 000 кг"
 */
export function formatWeight(kg: number | null): string {
    if (kg === null) return '—';
    return `${formatNumber(kg)} кг`;
}

/**
 * Format volume in m³
 */
export function formatVolume(m3: number | null): string {
    if (m3 === null) return '—';
    return `${formatNumber(m3)} м³`;
}

/**
 * Format price in USD
 * e.g. 275 → "275 $"
 */
export function formatPriceUsd(usd: number | null): string {
    if (usd === null) return '—';
    return `${formatNumber(usd)} $`;
}

/**
 * Build the Telegram URL for a message
 */
export function buildTelegramUrl(groupName: string, messageId: number): string {
    if (groupName.startsWith('@')) {
        return `https://t.me/${groupName.slice(1)}/${messageId}`;
    }
    // Numeric channel ID (private group)
    return `https://t.me/c/${groupName}/${messageId}`;
}
