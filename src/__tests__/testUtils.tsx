import type { ReactNode } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { MemoryRouter } from 'react-router-dom';
import { I18nextProvider } from 'react-i18next';
import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

// Create a minimal test i18n instance
const testI18n = i18n.createInstance();
testI18n.use(initReactI18next).init({
    lng: 'en',
    resources: {
        en: {
            translation: {
                'header.appName': 'YukHub',
                'auth.login': 'Sign In',
                'auth.username': 'Username',
                'auth.password': 'Password',
                'auth.submit': 'Sign In',
                'auth.logout': 'Sign Out',
                'auth.invalidCredentials': 'Invalid username or password',
                'filters.title': 'Filters',
                'filters.originRegion': 'Origin region',
                'filters.destRegion': 'Destination region',
                'filters.cargoType': 'Cargo type',
                'filters.truckType': 'Truck type',
                'filters.clearAll': 'Clear all',
                'filters.hasPhone': 'Has phone number',
                'filters.dateRange': 'Posted date',
                'filters.weightRange': 'Cargo weight, kg',
                'filters.priceRange': 'Price, USD',
                'filters.from': 'from',
                'filters.to': 'to',
                'sort.label': 'Sort by',
                'sort.posted_at_desc': 'Newest first',
                'sort.posted_at_asc': 'Oldest first',
                'sort.price_asc': 'Price: low to high',
                'sort.price_desc': 'Price: high to low',
                'sort.weight_desc': 'Weight: high to low',
                'posts.total': '{{count}} posts found',
                'posts.total_one': '{{count}} post found',
                'posts.empty': 'No posts found',
                'posts.emptyHint': 'Try changing your filters or search query',
                'posts.openTelegram': 'Open in Telegram',
                'posts.details': 'Details',
                'posts.origin': 'Origin',
                'posts.destination': 'Destination',
                'posts.cargoType': 'Cargo type',
                'posts.weight': 'Weight',
                'posts.volume': 'Volume',
                'posts.truckType': 'Truck type',
                'posts.tonnage': 'Tonnage',
                'posts.pickupDate': 'Pickup date',
                'posts.phone': 'Phone',
                'posts.price': 'Price',
                'posts.group': 'Group',
                'posts.postedAt': 'Posted',
                'posts.originalMessage': 'Original message',
                'posts.lowConfidence': 'Data may be inaccurate',
                'posts.newPosts': '{{count}} new posts',
                'posts.newPosts_one': '{{count}} new post',
                'posts.showNew': 'Show',
                'posts.loading': 'Loading...',
                'savedSearches.title': 'My Searches',
                'savedSearches.save': 'Save search',
                'savedSearches.empty': 'No saved searches',
                'savedSearches.namePlaceholder': 'Search name',
                'savedSearches.confirmSave': 'Save',
                'savedSearches.cancel': 'Cancel',
                'savedSearches.delete': 'Delete',
                'errors.serverError': 'Server error. Please try again later',
                'regions.Tashkent': 'Tashkent',
                'regions.Samarkand': 'Samarkand',
                'regions.Bukhara': 'Bukhara',
                'cargoTypes.chips': 'Chips',
                'cargoTypes.beverages': 'Beverages',
                'truckTypes.tent': 'Curtainsider',
                'truckTypes.refrigerator': 'Refrigerator',
            },
        },
    },
    interpolation: { escapeValue: false },
});

export function createTestQueryClient() {
    return new QueryClient({
        defaultOptions: {
            queries: { retry: false },
            mutations: { retry: false },
        },
    });
}

interface TestWrapperProps {
    children: ReactNode;
}

export function TestWrapper({ children }: TestWrapperProps) {
    const queryClient = createTestQueryClient();
    return (
        <I18nextProvider i18n={testI18n}>
            <QueryClientProvider client={queryClient}>
                <MemoryRouter>{children}</MemoryRouter>
            </QueryClientProvider>
        </I18nextProvider>
    );
}
