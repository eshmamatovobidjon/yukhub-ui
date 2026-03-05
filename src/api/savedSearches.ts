import { api } from './axios';
import type { SavedSearch, FilterState } from '@/types';

export async function getSavedSearches(): Promise<SavedSearch[]> {
    const { data } = await api.get<SavedSearch[]>('/api/v1/saved-searches');
    return data;
}

export async function createSavedSearch(
    name: string,
    filters: FilterState
): Promise<SavedSearch> {
    const { data } = await api.post<SavedSearch>('/api/v1/saved-searches', {
        name,
        filters,
    });
    return data;
}

export async function deleteSavedSearch(id: number): Promise<void> {
    await api.delete(`/api/v1/saved-searches/${id}`);
}
