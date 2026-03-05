export interface CargoPost {
    id: number;
    tg_message_id: number;
    tg_group_name: string;
    original_text: string;
    posted_at: string;
    origin_raw: string | null;
    origin_region: string | null;
    dest_raw: string | null;
    dest_region: string | null;
    dest_country: string | null;
    cargo_type: string | null;
    cargo_weight_kg: number | null;
    cargo_volume_m3: number | null;
    truck_type: string | null;
    truck_tonnage: number | null;
    pickup_date: string | null;
    contact_phone: string | null;
    price_raw: string | null;
    price_usd: number | null;
    parse_confidence: number;
    collected_at: string;
}

export interface PostsPage {
    items: CargoPost[];
    total: number;
    page: number;
    page_size: number;
    has_next: boolean;
}

export interface SavedSearch {
    id: number;
    name: string;
    filters: FilterState;
    created_at: string;
}

export interface FilterState {
    search: string;
    origin_regions: string[];
    dest_regions: string[];
    cargo_types: string[];
    truck_types: string[];
    date_from: string | null;
    date_to: string | null;
    weight_min: number | null;
    weight_max: number | null;
    price_min: number | null;
    price_max: number | null;
    has_phone: boolean;
    sort: SortOption;
}

export type SortOption =
    | 'posted_at_desc'
    | 'posted_at_asc'
    | 'price_asc'
    | 'price_desc'
    | 'weight_desc';

export interface User {
    username: string;
    tenant_name: string;
}
