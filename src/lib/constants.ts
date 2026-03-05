import type { SortOption } from '@/types';

export const UZ_REGIONS = [
    'Tashkent',
    'Tashkent Region',
    'Samarkand',
    'Bukhara',
    'Namangan',
    'Fergana',
    'Andijan',
    'Kashkadarya',
    'Surkhandarya',
    'Jizzakh',
    'Sirdaryo',
    'Navoiy',
    'Khorezm',
    'Karakalpakstan',
] as const;

export const CARGO_TYPES = [
    'beverages',
    'chips',
    'vegetables',
    'fruit',
    'fuel',
    'powder',
    'pipes',
    'machinery',
    'pellets',
    'sugar',
    'water',
    'animal feed',
    'construction materials',
    'other',
] as const;

export const TRUCK_TYPES = [
    'tent',
    'refrigerator',
    'flatbed',
    'box',
    'tanker',
    'container',
    'other',
] as const;

export const SORT_OPTIONS: { value: SortOption; labelKey: string }[] = [
    { value: 'posted_at_desc', labelKey: 'sort.posted_at_desc' },
    { value: 'posted_at_asc', labelKey: 'sort.posted_at_asc' },
    { value: 'price_asc', labelKey: 'sort.price_asc' },
    { value: 'price_desc', labelKey: 'sort.price_desc' },
    { value: 'weight_desc', labelKey: 'sort.weight_desc' },
];

export const PAGE_SIZE = 30;
