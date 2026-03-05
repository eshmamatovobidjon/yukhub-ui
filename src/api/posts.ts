import { api } from './axios';
import type { FilterState, PostsPage, CargoPost } from '@/types';

function buildQueryParams(f: FilterState, page: number) {
    return {
        page,
        page_size: 30,
        search: f.search || undefined,
        origin_region: f.origin_regions.length ? f.origin_regions.join(',') : undefined,
        dest_region: f.dest_regions.length ? f.dest_regions.join(',') : undefined,
        cargo_type: f.cargo_types.length ? f.cargo_types.join(',') : undefined,
        truck_type: f.truck_types.length ? f.truck_types.join(',') : undefined,
        date_from: f.date_from || undefined,
        date_to: f.date_to || undefined,
        weight_min: f.weight_min ?? undefined,
        weight_max: f.weight_max ?? undefined,
        price_min: f.price_min ?? undefined,
        price_max: f.price_max ?? undefined,
        has_phone: f.has_phone || undefined,
        sort: f.sort,
    };
}

export async function getPosts(
    filters: FilterState,
    page: number
): Promise<PostsPage> {
    const params = buildQueryParams(filters, page);
    const { data } = await api.get<PostsPage>('/api/v1/posts', { params });
    return data;
}

export async function getPost(id: number): Promise<CargoPost> {
    const { data } = await api.get<CargoPost>(`/api/v1/posts/${id}`);
    return data;
}
