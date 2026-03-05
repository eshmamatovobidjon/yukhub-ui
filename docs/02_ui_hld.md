# YukHub — UI High Level Design (HLD)

## 1. Technology Stack

| Layer | Choice | Rationale |
|---|---|---|
| Framework | React 18 + TypeScript | Type safety, large ecosystem |
| Build tool | Vite | Fast dev server, small bundles |
| Routing | React Router v6 | Standard SPA routing |
| State management | Zustand | Lightweight, no boilerplate |
| Server state / cache | TanStack Query (React Query) | Handles caching, pagination, background refresh |
| UI component base | shadcn/ui + Tailwind CSS | Unstyled components, full design control |
| HTTP client | Axios | Interceptors for JWT injection and 401 handling |
| Form handling | React Hook Form + Zod | Login form validation |
| i18n | react-i18next + i18next | Industry standard, lazy-loads language bundles, supports plurals |

---

## 2. Application Architecture

```
┌─────────────────────────────────────────────────────────┐
│                        Browser                          │
│                                                         │
│  ┌──────────────────────────────────────────────────┐   │
│  │                  React SPA                       │   │
│  │                                                  │   │
│  │  ┌─────────────┐    ┌──────────────────────────┐ │   │
│  │  │  Auth Layer │    │     Dashboard Layer       │ │   │
│  │  │  /login     │    │  /dashboard               │ │   │
│  │  └─────────────┘    │   ├── FilterPanel         │ │   │
│  │                     │   ├── SearchBar            │ │   │
│  │                     │   ├── ActiveFilterChips    │ │   │
│  │                     │   ├── CargoPostList        │ │   │
│  │                     │   │    └── CargoCard       │ │   │
│  │                     │   │         └── DetailDlg  │ │   │
│  │                     │   └── SavedSearchesPanel   │ │   │
│  │                     └──────────────────────────┘ │   │
│  │                                                  │   │
│  │  ┌────────────────────────────────────────────┐  │   │
│  │  │  Global State (Zustand)                    │  │   │
│  │  │  authStore: { user, token, logout() }      │  │   │
│  │  │  filterStore: { filters, search, sort,     │  │   │
│  │  │                 setFilter, resetAll() }    │  │   │
│  │  └────────────────────────────────────────────┘  │   │
│  │                                                  │   │
│  │  ┌────────────────────────────────────────────┐  │   │
│  │  │  TanStack Query Cache                      │  │   │
│  │  │  ['posts', filters]  → paginated list      │  │   │
│  │  │  ['post', id]        → single post         │  │   │
│  │  │  ['savedSearches']   → user's saved list   │  │   │
│  │  └────────────────────────────────────────────┘  │   │
│  └──────────────────────────────────────────────────┘   │
│                         │                               │
│                    Axios + JWT                          │
└─────────────────────────│───────────────────────────────┘
                          │ HTTPS
┌─────────────────────────▼───────────────────────────────┐
│               YukHub Backend API (FastAPI)               │
└─────────────────────────────────────────────────────────┘
```

---

## 3. Page Structure

### 3.1 `/login`
Single centred card with username/password form. JWT is set as `httpOnly` cookie by the backend on success. Client-side stores only the decoded user info (username, tenant name) in Zustand `authStore`. If the user navigates to any protected route without a valid session, they are redirected here.

### 3.2 `/dashboard` (protected)
The single main page. Divided into three zones:

```
┌──────────────────────────────────────────────────────────────┐
│  HEADER: YukHub logo | Username | Logout button              │
├──────────────┬───────────────────────────────────────────────┤
│              │  🔍 Search bar                [Sort ▾]        │
│  SAVED       │  Active filter chips  [Clear all]             │
│  SEARCHES    ├───────────────────────────────────────────────┤
│  PANEL       │                                               │
│  (sidebar)   │  🔔 3 новых объявления  [ Показать ]  ✕      │  ← SSE banner (hidden when 0)
│              ├───────────────────────────────────────────────┤
│              │  Показано: 142 объявления                     │
│              │                                               │
│  ────────    │  ┌─────────────┐  ┌─────────────┐            │
│  FILTER      │  │  CargoCard  │  │  CargoCard  │  ...       │
│  PANEL       │  └─────────────┘  └─────────────┘            │
│  (sidebar)   │  ┌─────────────┐  ┌─────────────┐            │
│              │  │  CargoCard  │  │  CargoCard  │  ...       │
│              │  └─────────────┘  └─────────────┘            │
│              │                                               │
│              │  [loading spinner on scroll]                  │
└──────────────┴───────────────────────────────────────────────┘
```

On mobile: the left sidebar is hidden; a floating "Фильтры" button opens it as a bottom sheet.

---

## 4. Data Flow

### 4.1 Cargo Post Listing
```
User changes filter
       │
filterStore.setFilter(key, value)
       │
URL query string updated (replaceState)
       │
TanStack Query key ['posts', filters] invalidated
       │
GET /api/v1/posts?origin_region=...&page=1
       │
Response cached by TanStack Query
       │
CargoPostList re-renders with new cards
```

### 4.4 Real-Time SSE Flow
```
Dashboard mounts
       │
useNewPosts() hook opens EventSource
  → GET /api/v1/posts/stream  (cookie auth via withCredentials)
       │
Server: asyncpg LISTEN 'new_cargo_post'
       │
Collector inserts new row into cargo_posts
       │
Collector calls: NOTIFY new_cargo_post, '<json payload>'
       │
API receives notification via asyncpg listener
       │
API pushes SSE event to all connected clients:
  data: {"id":123,"origin_region":"Tashkent","dest_region":"Samarkand",...}
       │
useNewPosts() receives event
       │
Client-side filter match check against filterStore.filters
       │
If matches (or no filters active):
  newPostsCount += 1
  Show banner "🔔 N новых объявлений [Показать]"
       │
User clicks "Показать"
       │
queryClient.invalidateQueries(['posts', filters])
newPostsCount = 0, banner dismissed
```
```
User clicks "Сохранить поиск"
       │
Dialog asks for name
       │
POST /api/v1/saved-searches { name, filters }
       │
['savedSearches'] cache invalidated
       │
New entry appears in SavedSearchesPanel
```

### 4.3 Authentication Flow
```
User submits login form
       │
POST /api/v1/auth/login { username, password }
       │
Backend sets httpOnly cookie 'yukhub_token'
Backend returns { username }
       │
authStore.setUser({ username })
       │
Redirect to /dashboard
```

---

## 5. Multi-Tenant Strategy (Shared Data Pool)

All users across all client companies share the same cargo post data. Tenant isolation applies only to user management:

- Each user record in the backend has a `tenant_id` linking them to their company.
- The YukHub admin creates user accounts manually (via backend admin endpoint or direct DB insert).
- There are no per-tenant data filters — every logged-in user sees all posts.
- Saved searches are strictly per-user (not shared within the company).
- Future: tenant-level branding (logo, primary colour) stored in a `tenants` table and returned at login.

---

## 6. URL Design

| URL | Description |
|---|---|
| `/login` | Login page |
| `/dashboard` | Main cargo list (no filters) |
| `/dashboard?origin=Tashkent&dest=Samarkand&cargo=chips` | Filtered view |
| `/dashboard?search=картошка&sort=price_asc` | Text search + sort |

Filter state is always reflected in the URL. Pasting the URL into a new browser tab restores the exact same view (useful for sharing routes with colleagues).

---

## 7. Internationalisation Architecture

### 7.1 Language Switch Flow
```
User clicks language selector (RU / UZ / EN)
       │
i18n.changeLanguage('uz')
       │
localStorage.setItem('yukhub-lang', 'uz')
       │
i18next lazy-loads /locales/uz/translation.json
       │
All components using useTranslation() re-render
```

### 7.2 Translation File Structure
```
public/
└── locales/
    ├── ru/
    │   └── translation.json   # Russian (default fallback)
    ├── uz/
    │   └── translation.json   # Uzbek
    └── en/
        └── translation.json   # English
```

### 7.3 Language Selector in Header
A compact three-button toggle in the top-right of the header:
```
[ RU ]  [ UZ ]  [ EN ]
```
The active language is highlighted. Always visible on all screen sizes.

### 7.4 Locale Detection on First Visit
```
localStorage 'yukhub-lang' exists     → use it (user preference wins)
navigator.language starts with 'ru'   → 'ru'
navigator.language starts with 'uz'   → 'uz'
anything else                          → 'en'
```

---

## 8. Error Handling Strategy

| Scenario | UI behaviour |
|---|---|
| 401 Unauthorized | Clear auth state → redirect to `/login` |
| 403 Forbidden | Toast: `t('errors.forbidden')` |
| 500 / Network error | Toast with retry button; list shows last cached data |
| Empty results | Illustration + `t('posts.empty')` message + `t('filters.clearAll')` button |
| Token expiry during session | Silent refresh attempt; if failed → redirect to login |
