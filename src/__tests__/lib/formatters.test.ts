import { describe, it, expect } from 'vitest';
import {
    formatDate,
    formatDateTime,
    formatNumber,
    formatWeight,
    formatVolume,
    formatPriceUsd,
    buildTelegramUrl,
} from '@/lib/formatters';

describe('formatDate', () => {
    it('formats ISO date to DD.MM.YYYY', () => {
        expect(formatDate('2026-03-04T15:42:00Z')).toBe('04.03.2026');
    });

    it('returns — for null', () => {
        expect(formatDate(null)).toBe('—');
    });

    it('returns — for invalid date', () => {
        expect(formatDate('not-a-date')).toBe('—');
    });
});

describe('formatDateTime', () => {
    it('formats ISO datetime to DD.MM.YYYY HH:mm', () => {
        // Use a fixed UTC offset to keep test stable
        const result = formatDateTime('2026-03-04T15:42:00Z');
        expect(result).toMatch(/04\.03\.2026 \d{2}:\d{2}/);
    });

    it('returns — for null', () => {
        expect(formatDateTime(null)).toBe('—');
    });
});

describe('formatNumber', () => {
    it('adds space as thousands separator', () => {
        expect(formatNumber(3000)).toBe('3 000');
        expect(formatNumber(1000000)).toBe('1 000 000');
    });

    it('returns — for null', () => {
        expect(formatNumber(null)).toBe('—');
    });

    it('handles small numbers without separator', () => {
        expect(formatNumber(42)).toBe('42');
    });
});

describe('formatWeight', () => {
    it('formats weight with unit', () => {
        expect(formatWeight(3000)).toBe('3 000 кг');
    });

    it('returns — for null', () => {
        expect(formatWeight(null)).toBe('—');
    });
});

describe('formatVolume', () => {
    it('formats volume with unit', () => {
        expect(formatVolume(25)).toBe('25 м³');
    });

    it('returns — for null', () => {
        expect(formatVolume(null)).toBe('—');
    });
});

describe('formatPriceUsd', () => {
    it('formats price with $ sign', () => {
        expect(formatPriceUsd(275)).toBe('275 $');
    });

    it('formats large prices with space separator', () => {
        expect(formatPriceUsd(1500)).toBe('1 500 $');
    });

    it('returns — for null', () => {
        expect(formatPriceUsd(null)).toBe('—');
    });
});

describe('buildTelegramUrl', () => {
    it('builds URL for username-based group', () => {
        expect(buildTelegramUrl('@yukuzrus', 123)).toBe(
            'https://t.me/yukuzrus/123'
        );
    });

    it('builds URL for numeric channel ID', () => {
        expect(buildTelegramUrl('1234567890', 456)).toBe(
            'https://t.me/c/1234567890/456'
        );
    });
});
