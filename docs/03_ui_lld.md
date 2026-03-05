# YukHub — UI Low Level Design (LLD)

## 1. Project Structure

```
src/
├── api/
│   ├── axios.ts            # Axios instance, interceptors
│   ├── auth.ts             # login(), logout()
│   ├── posts.ts            # getPosts(), getPost()
│   └── savedSearches.ts    # getSaved(), createSaved(), deleteSaved()
├── components/
│   ├── layout/
│   │   ├── AppLayout.tsx   # Header + sidebar + main content shell
│   │   ├── Header.tsx
│   │   └── Sidebar.tsx
│   ├── auth/
│   │   └── LoginForm.tsx
│   ├── posts/
│   │   ├── CargoCard.tsx
│   │   ├── CargoPostList.tsx
│   │   ├── PostDetailDialog.tsx
│   │   ├── NewPostsBanner.tsx   ← SSE notification banner
│   │   └── EmptyState.tsx
│   ├── filters/
│   │   ├── FilterPanel.tsx
│   │   ├── RegionSelect.tsx
│   │   ├── CargoTypeSelect.tsx
│   │   ├── TruckTypeSelect.tsx
│   │   ├── DateRangePicker.tsx
│   │   ├── WeightRange.tsx
│   │   ├── PriceRange.tsx
│   │   └── ActiveFilterChips.tsx
│   ├── search/
│   │   ├── SearchBar.tsx
│   │   └── SortDropdown.tsx
│   └── savedSearches/
│       ├── SavedSearchesPanel.tsx
│       ├── SaveSearchDialog.tsx
│       └── SavedSearchItem.tsx
├── stores/
│   ├── authStore.ts
│   └── filterStore.ts
├── hooks/
│   ├── usePosts.ts
│   ├── useSavedSearches.ts
│   └── useNewPosts.ts         ← SSE connection + new post counter
├── types/
│   └── index.ts
├── lib/
│   ├── constants.ts        # Region list, cargo types, truck types
│   ├── formatters.ts       # Date, currency, weight formatting
│   └── i18n.ts             # i18next initialisation
├── locales/
│   ├── ru/translation.json
│   ├── uz/translation.json
│   └── en/translation.json
├── pages/
│   ├── LoginPage.tsx
│   └── DashboardPage.tsx
├── router.tsx
└── main.tsx
```

---

## 2. TypeScript Types

```typescript
// types/index.ts

export interface CargoPost {
  id: number;
  tg_message_id: number;
  tg_group_name: string;
  original_text: string;
  posted_at: string;           // ISO datetime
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
  date_from: string | null;   // YYYY-MM-DD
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
```

---

## 3. Store Definitions

### 3.1 authStore

```typescript
// stores/authStore.ts
import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface AuthStore {
  user: User | null;
  setUser: (user: User) => void;
  logout: () => void;
}

export const useAuthStore = create<AuthStore>()(
  persist(
    (set) => ({
      user: null,
      setUser: (user) => set({ user }),
      logout: () => set({ user: null }),
    }),
    { name: 'yukhub-auth' }  // sessionStorage only
  )
);
```

### 3.2 filterStore

```typescript
// stores/filterStore.ts
import { create } from 'zustand';

const DEFAULT_FILTERS: FilterState = {
  search: '',
  origin_regions: [],
  dest_regions: [],
  cargo_types: [],
  truck_types: [],
  date_from: null,
  date_to: null,
  weight_min: null,
  weight_max: null,
  price_min: null,
  price_max: null,
  has_phone: false,
  sort: 'posted_at_desc',
};

interface FilterStore {
  filters: FilterState;
  setFilter: <K extends keyof FilterState>(key: K, value: FilterState[K]) => void;
  applyFilters: (filters: FilterState) => void;
  resetAll: () => void;
}

export const useFilterStore = create<FilterStore>((set) => ({
  filters: DEFAULT_FILTERS,
  setFilter: (key, value) =>
    set((s) => ({ filters: { ...s.filters, [key]: value } })),
  applyFilters: (filters) => set({ filters }),
  resetAll: () => set({ filters: DEFAULT_FILTERS }),
}));
```

---

## 4. API Layer

### 4.1 Axios Instance

```typescript
// api/axios.ts
import axios from 'axios';

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  withCredentials: true,   // send httpOnly cookie automatically
});

api.interceptors.response.use(
  (r) => r,
  (err) => {
    if (err.response?.status === 401) {
      useAuthStore.getState().logout();
      window.location.href = '/login';
    }
    return Promise.reject(err);
  }
);
```

### 4.2 Posts API

```typescript
// api/posts.ts
export async function getPosts(
  filters: FilterState,
  page: number
): Promise<PostsPage> {
  const params = buildQueryParams(filters, page);
  const { data } = await api.get('/api/v1/posts', { params });
  return data;
}

export async function getPost(id: number): Promise<CargoPost> {
  const { data } = await api.get(`/api/v1/posts/${id}`);
  return data;
}

function buildQueryParams(f: FilterState, page: number) {
  return {
    page,
    page_size: 30,
    search: f.search || undefined,
    origin_region: f.origin_regions.join(',') || undefined,
    dest_region: f.dest_regions.join(',') || undefined,
    cargo_type: f.cargo_types.join(',') || undefined,
    truck_type: f.truck_types.join(',') || undefined,
    date_from: f.date_from || undefined,
    date_to: f.date_to || undefined,
    weight_min: f.weight_min || undefined,
    weight_max: f.weight_max || undefined,
    price_min: f.price_min || undefined,
    price_max: f.price_max || undefined,
    has_phone: f.has_phone || undefined,
    sort: f.sort,
  };
}
```

---

## 5. Component Specifications

### 5.1 CargoCard

**Layout:**
```
┌─────────────────────────────────────────────────────┐
│  🏙 Ташкент  →  Самарканд           📅 04.03.2026   │
│  Toshkent         Samarkand                          │
├─────────────────────────────────────────────────────┤
│  📦 Chips · 3 000 кг                                │
│  🚛 Тент · 20 т                                     │
│  💰 275 $ (3.5 млн)                                 │
│  📞 +998 93 951 5177                                 │
├─────────────────────────────────────────────────────┤
│  yukuzrus · 04.03.2026 15:42         [📋] [➡ TG]   │
└─────────────────────────────────────────────────────┘
```

**Props:**
```typescript
interface CargoCardProps {
  post: CargoPost;
  onOpenDetail: (post: CargoPost) => void;
}
```

**Telegram link construction:**
```typescript
const tgUrl = post.tg_group_name.startsWith('@')
  ? `https://t.me/${post.tg_group_name.slice(1)}/${post.tg_message_id}`
  : `https://t.me/c/${post.tg_group_name}/${post.tg_message_id}`;
```
Note: if `tg_group_name` is a numeric channel ID (private group), use `/c/` format. If username-based, use the username directly.

**Confidence indicator:** Cards with `parse_confidence < 0.7` show a small amber `⚠` icon with tooltip "Данные могут быть неточными".

### 5.2 PostDetailDialog

**Layout:**
```
┌──────────────────────────────────────────── ✕ ──┐
│  Ташкент → Самарканд                             │
│  ─────────────────────────────────────────────   │
│  Откуда:      Toshkent (Ташкент)                 │
│  Куда:        Samarkand (Самарканд)              │
│  Тип груза:   Chips                              │
│  Вес:         3 000 кг                           │
│  Объём:       —                                  │
│  Тип фуры:    Тент                               │
│  Грузоподъём: 20 т                               │
│  Дата загр.:  04.03.2026                         │
│  Телефон:     +998 93 951 5177                   │
│  Цена:        275 $ (3.5 млн сум)                │
│  Группа:      yukuzrus                           │
│  Опубликовано: 04.03.2026 15:42                  │
│  ─────────────────────────────────────────────   │
│  Оригинал:                                       │
│  ┌─────────────────────────────────────────────┐ │
│  │ Тошкент - Бухоро 4.7 млн                   │ │
│  │ ...                                         │ │
│  └─────────────────────────────────────────────┘ │
│                           [ Открыть в Telegram ] │
└──────────────────────────────────────────────────┘
```

**Props:**
```typescript
interface PostDetailDialogProps {
  post: CargoPost | null;
  open: boolean;
  onClose: () => void;
}
```

### 5.3 FilterPanel

Renders a vertical stack of filter sections. Each section is collapsible. Sections:
1. Регион отправки (RegionSelect multi)
2. Регион назначения (RegionSelect multi)
3. Тип груза (CargoTypeSelect multi)
4. Тип транспорта (TruckTypeSelect multi)
5. Дата публикации (DateRangePicker)
6. Вес груза, кг (two number inputs: от / до)
7. Цена, USD (PriceRange dual slider)
8. Только с телефоном (Toggle)

**All filter changes debounced 300 ms before updating filterStore.**

### 5.4 ActiveFilterChips

Reads `filterStore.filters` and renders one chip per active filter. Each chip has an `✕` to remove that specific filter. Example chips:
- `Откуда: Ташкент ✕`
- `Груз: Chips ✕`
- `Цена: 200–500 $ ✕`

### 5.5 SavedSearchesPanel

```typescript
interface SavedSearchItemProps {
  search: SavedSearch;
  onApply: (search: SavedSearch) => void;
  onDelete: (id: number) => void;
}
```

Clicking the item name calls `filterStore.applyFilters(search.filters)` and updates the URL.

---

## 6. TanStack Query Hooks

### 6.1 usePosts

```typescript
// hooks/usePosts.ts
export function usePosts(filters: FilterState) {
  return useInfiniteQuery({
    queryKey: ['posts', filters],
    queryFn: ({ pageParam = 1 }) => getPosts(filters, pageParam),
    getNextPageParam: (lastPage) =>
      lastPage.has_next ? lastPage.page + 1 : undefined,
    staleTime: 60_000,         // 1 min cache
    refetchOnWindowFocus: false,
  });
}
```

### 6.2 useSavedSearches

```typescript
export function useSavedSearches() {
  return useQuery({
    queryKey: ['savedSearches'],
    queryFn: getSavedSearches,
    staleTime: Infinity,
  });
}
```

### 6.3 useNewPosts (SSE hook)

```typescript
// hooks/useNewPosts.ts
import { useState, useEffect, useRef, useCallback } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { useFilterStore } from '@/stores/filterStore';
import type { CargoPost } from '@/types';

function postMatchesFilters(post: CargoPost, filters: FilterState): boolean {
  if (filters.origin_regions.length > 0 &&
      !filters.origin_regions.includes(post.origin_region ?? '')) return false;
  if (filters.dest_regions.length > 0 &&
      !filters.dest_regions.includes(post.dest_region ?? '')) return false;
  if (filters.cargo_types.length > 0 &&
      !filters.cargo_types.includes(post.cargo_type ?? '')) return false;
  if (filters.truck_types.length > 0 &&
      !filters.truck_types.includes(post.truck_type ?? '')) return false;
  if (filters.has_phone && !post.contact_phone) return false;
  return true;
}

export function useNewPosts() {
  const [count, setCount] = useState(0);
  const queryClient = useQueryClient();
  const { filters } = useFilterStore();
  const filtersRef = useRef(filters);
  filtersRef.current = filters;   // always latest without re-subscribing

  useEffect(() => {
    const es = new EventSource(
      `${import.meta.env.VITE_API_URL}/api/v1/posts/stream`,
      { withCredentials: true }   // sends httpOnly cookie
    );

    es.addEventListener('new_post', (e: MessageEvent) => {
      try {
        const post: CargoPost = JSON.parse(e.data);
        if (postMatchesFilters(post, filtersRef.current)) {
          setCount((n) => n + 1);
        }
      } catch {
        // malformed event — ignore
      }
    });

    es.onerror = () => {
      // EventSource auto-reconnects after 3s by default — no manual retry needed
    };

    return () => es.close();
  }, []);  // open once on mount, close on unmount

  const refresh = useCallback(() => {
    setCount(0);
    queryClient.invalidateQueries({ queryKey: ['posts'] });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [queryClient]);

  const dismiss = useCallback(() => setCount(0), []);

  return { count, refresh, dismiss };
}
```

### 6.4 NewPostsBanner Component

```typescript
// components/posts/NewPostsBanner.tsx
import { useTranslation } from 'react-i18next';

interface Props {
  count: number;
  onShow: () => void;
  onDismiss: () => void;
}

export function NewPostsBanner({ count, onShow, onDismiss }: Props) {
  const { t } = useTranslation();
  if (count === 0) return null;

  return (
    <div className="flex items-center justify-between
                    bg-primary/10 border border-primary/30
                    rounded-lg px-4 py-2 mb-3 text-sm">
      <span>
        🔔 {t('posts.newPosts', { count })}
      </span>
      <div className="flex gap-2">
        <button
          onClick={onShow}
          className="font-medium text-primary hover:underline"
        >
          {t('posts.showNew')}
        </button>
        <button
          onClick={onDismiss}
          className="text-muted-foreground hover:text-foreground"
          aria-label="Dismiss"
        >
          ✕
        </button>
      </div>
    </div>
  );
}
```

Usage in `DashboardPage.tsx`:
```typescript
const { count, refresh, dismiss } = useNewPosts();

// In JSX, above the CargoPostList:
<NewPostsBanner count={count} onShow={refresh} onDismiss={dismiss} />
```

Add i18n keys for the banner:
```json
"posts": {
  "newPosts": "{{count}} new post",
  "newPosts_few": "{{count}} new posts",
  "newPosts_many": "{{count}} new posts",
  "showNew": "Show"
}
```
Russian plurals: `"newPosts_one": "{{count}} новое объявление"`, `"newPosts_few": "{{count}} новых объявления"`, `"newPosts_many": "{{count}} новых объявлений"`

```typescript
// lib/constants.ts

export const UZ_REGIONS = [
  'Tashkent', 'Tashkent Region', 'Samarkand', 'Bukhara', 'Namangan',
  'Fergana', 'Andijan', 'Kashkadarya', 'Surkhandarya', 'Jizzakh',
  'Sirdaryo', 'Navoiy', 'Khorezm', 'Karakalpakstan',
];

export const CARGO_TYPES = [
  'beverages', 'chips', 'vegetables', 'fruit', 'fuel', 'powder',
  'pipes', 'machinery', 'pellets', 'sugar', 'water', 'animal feed',
  'construction materials', 'other',
];

export const TRUCK_TYPES = [
  'tent', 'refrigerator', 'flatbed', 'box', 'tanker', 'container', 'other',
];

export const SORT_OPTIONS: { value: SortOption; label: string }[] = [
  { value: 'posted_at_desc', label: 'Сначала новые' },
  { value: 'posted_at_asc',  label: 'Сначала старые' },
  { value: 'price_asc',      label: 'Цена: по возрастанию' },
  { value: 'price_desc',     label: 'Цена: по убыванию' },
  { value: 'weight_desc',    label: 'Вес: по убыванию' },
];
```

---

## 8. Internationalisation

### 8.1 i18next Initialisation

```typescript
// lib/i18n.ts
import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';
import Backend from 'i18next-http-backend';

i18n
  .use(Backend)               // lazy-loads /locales/{lng}/translation.json
  .use(LanguageDetector)      // reads localStorage then navigator.language
  .use(initReactI18next)
  .init({
    fallbackLng: 'ru',
    supportedLngs: ['ru', 'uz', 'en'],
    detection: {
      order: ['localStorage', 'navigator'],
      lookupLocalStorage: 'yukhub-lang',
      caches: ['localStorage'],
    },
    backend: { loadPath: '/locales/{{lng}}/translation.json' },
    interpolation: { escapeValue: false },
  });

export default i18n;
```

Add to `public/locales/` — three files, same key structure:

```
public/locales/
  ru/translation.json   ← Russian (fallback)
  uz/translation.json   ← Uzbek
  en/translation.json   ← English
```

### 8.2 Key Namespace Structure

```json
{
  "auth":          { "login", "username", "password", "submit", "logout", "invalidCredentials" },
  "header":        { "appName" },
  "filters":       { "title", "originRegion", "destRegion", "cargoType", "truckType",
                     "dateFrom", "dateTo", "weightMin", "weightMax",
                     "priceMin", "priceMax", "hasPhone", "clearAll", "apply" },
  "sort":          { "label", "posted_at_desc", "posted_at_asc", "price_asc", "price_desc", "weight_desc" },
  "posts":         { "total", "empty", "emptyHint", "openTelegram", "details",
                     "origin", "destination", "cargoType", "weight", "volume",
                     "truckType", "tonnage", "pickupDate", "phone", "price",
                     "group", "postedAt", "originalMessage", "lowConfidence" },
  "savedSearches": { "title", "save", "namePlaceholder", "confirmSave", "delete", "maxReached", "empty" },
  "errors":        { "forbidden", "serverError", "networkError", "retry" },
  "regions":       { "Tashkent", "Samarkand", "Bukhara", ... (all 14 regions) },
  "cargoTypes":    { "beverages", "chips", "vegetables", ... },
  "truckTypes":    { "tent", "refrigerator", "flatbed", ... }
}
```

Sample values across languages for the same key:

| Key | ru | uz | en |
|---|---|---|---|
| `filters.originRegion` | Регион отправки | Yuklash hududi | Origin region |
| `posts.empty` | Объявления не найдены | E'lonlar topilmadi | No posts found |
| `posts.openTelegram` | Открыть в Telegram | Telegramda ochish | Open in Telegram |
| `regions.Tashkent` | Ташкент | Toshkent | Tashkent |
| `regions.Karakalpakstan` | Каракалпакстан | Qoraqalpog'iston | Karakalpakstan |
| `truckTypes.tent` | Тент | Tent | Curtainsider |
| `cargoTypes.beverages` | Напитки | Ichimliklar | Beverages |

### 8.3 Using Translations in Components

```typescript
import { useTranslation } from 'react-i18next';

// Static string
const { t } = useTranslation();
t('filters.clearAll')

// Dynamic value from DB (region, cargo type, truck type)
t(`regions.${post.origin_region}`)    // "Ташкент" / "Toshkent" / "Tashkent"
t(`cargoTypes.${post.cargo_type}`)    // "Напитки" / "Ichimliklar" / "Beverages"
t(`truckTypes.${post.truck_type}`)    // "Тент" / "Tent" / "Curtainsider"

// Pluralisation
t('posts.total', { count: 142 })      // "142 объявления" / "142 ta e'lon" / "142 posts found"
```

### 8.4 Language Selector Component

```typescript
// components/layout/LanguageSelector.tsx
import { useTranslation } from 'react-i18next';

const LANGS = [
  { code: 'ru', label: 'RU' },
  { code: 'uz', label: 'UZ' },
  { code: 'en', label: 'EN' },
];

export function LanguageSelector() {
  const { i18n } = useTranslation();
  return (
    <div className="flex gap-1">
      {LANGS.map(({ code, label }) => (
        <button
          key={code}
          onClick={() => i18n.changeLanguage(code)}
          className={`px-2 py-1 rounded text-sm font-medium transition-colors ${
            i18n.language.startsWith(code)
              ? 'bg-primary text-white'
              : 'text-muted-foreground hover:bg-muted'
          }`}
          aria-pressed={i18n.language.startsWith(code)}
        >
          {label}
        </button>
      ))}
    </div>
  );
}
```

Placed in `Header.tsx`, always visible on desktop and mobile.

### 8.5 Required npm Packages

```bash
npm install react-i18next i18next i18next-browser-languagedetector i18next-http-backend
```

---

## 9. Routing

```typescript
// router.tsx
const router = createBrowserRouter([
  {
    path: '/login',
    element: <LoginPage />,
  },
  {
    path: '/',
    element: <ProtectedRoute />,   // redirects to /login if no auth
    children: [
      { index: true, element: <Navigate to="/dashboard" replace /> },
      { path: 'dashboard', element: <DashboardPage /> },
    ],
  },
]);
```

`ProtectedRoute` checks `useAuthStore().user` — if null, navigates to `/login` preserving the intended URL in `state.from`.

---

## 10. Environment Variables

```env
VITE_API_URL=https://api.yukhub.uz
```
