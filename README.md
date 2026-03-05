# YukHub UI

A cargo logistics dashboard for browsing, filtering, and managing parsed cargo posts from Telegram channels. Built with React, TypeScript, Vite, and Tailwind CSS.

---

## Table of Contents

- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Environment Variables](#environment-variables)
- [Development](#development)
- [Building for Production](#building-for-production)
- [Preview Production Build](#preview-production-build)
- [Running Tests](#running-tests)
- [Linting](#linting)
- [Docker](#docker)
- [Connecting to the Backend](#connecting-to-the-backend)
- [Authentication](#authentication)
- [Internationalization (i18n)](#internationalization-i18n)
- [Project Structure](#project-structure)
- [Key Technologies](#key-technologies)
- [Troubleshooting](#troubleshooting)

---

## Prerequisites

| Tool    | Version  |
|---------|----------|
| Node.js | >= 18.x  |
| npm     | >= 9.x   |

Verify your versions:

```bash
node -v
npm -v
```

---

## Installation

Clone the repository and install dependencies:

```bash
git clone <repository-url>
cd yukhub-ui
npm install
```

---

## Environment Variables

Environment variables are managed via a `.env` file in the project root. Vite exposes variables prefixed with `VITE_` to the client code.

| Variable       | Description                          | Default                    |
|----------------|--------------------------------------|----------------------------|
| `VITE_API_URL` | Base URL of the YukHub backend API   | `http://localhost:8000`    |

### Setup

1. Copy or create a `.env` file in the project root:

```bash
# .env
VITE_API_URL=http://localhost:8000
```

2. For different environments, create override files:

| File              | Purpose                              | Git-tracked? |
|-------------------|--------------------------------------|--------------|
| `.env`            | Default values for all environments  | Yes (safe defaults only) |
| `.env.local`      | Local overrides (highest priority)   | No           |
| `.env.development`| Development-specific values          | Optional     |
| `.env.production` | Production-specific values           | Optional     |

3. In production, set the variable to your real API URL:

```bash
# .env.production
VITE_API_URL=https://api.yukhub.example.com
```

> **Note:** Environment variables are embedded at **build time**, not at runtime. You must rebuild the app after changing `.env.production`.

### Accessing in Code

```typescript
const apiUrl = import.meta.env.VITE_API_URL;
```

---

## Development

Start the development server with hot module replacement (HMR):

```bash
npm run dev
```

This starts a local dev server (default: `http://localhost:5173`). The page auto-reloads on code changes.

### Specifying a Custom Port

```bash
npx vite --port 3000
```

### Stopping the Dev Server

Press `Ctrl + C` in the terminal where the server is running.

---

## Building for Production

Run the TypeScript compiler and then build optimized static assets:

```bash
npm run build
```

This runs two steps:
1. `tsc -b` — Type-checks the entire project
2. `vite build` — Produces optimized output in the `dist/` directory

Output files are placed in `dist/`:
```
dist/
├── index.html
└── assets/
    ├── index-XXXXXXXX.js    (~170 KB gzipped)
    └── index-XXXXXXXX.css   (~22 KB)
```

### Type-Check Only (No Build)

```bash
npx tsc -b
```

---

## Preview Production Build

After building, preview the production bundle locally:

```bash
npm run preview
```

This serves the `dist/` folder at `http://localhost:4173`. Useful for verifying the production build before deployment.

### Stopping the Preview Server

Press `Ctrl + C` in the terminal.

---

## Running Tests

Tests are powered by **Vitest** with **Testing Library** and run in a `jsdom` environment.

### Run All Tests Once

```bash
npm test
```

### Run Tests in Watch Mode

```bash
npm run test:watch
```

Tests re-run automatically when files change. Press `q` to quit watch mode.

### Run Tests with Coverage

```bash
npm run test:coverage
```

### Run a Specific Test File

```bash
npx vitest run src/__tests__/components/CargoCard.test.tsx
```

### Run Tests Matching a Pattern

```bash
npx vitest run -t "should display"
```

### Test Configuration

Tests are configured in `vitest.config.ts` (separate from `vite.config.ts`):
- **Environment:** jsdom
- **Globals:** `describe`, `it`, `expect` available without imports
- **Setup file:** `src/__tests__/setup.ts` (loads `@testing-library/jest-dom` matchers)
- **Path alias:** `@` resolves to `./src`

### Test File Locations

```
src/__tests__/
├── setup.ts                    # Test setup (jest-dom matchers)
├── testUtils.tsx               # Shared render helper with providers
├── lib/
│   └── formatters.test.ts      # Utility function tests
├── stores/
│   ├── authStore.test.ts       # Auth store tests
│   └── filterStore.test.ts     # Filter store tests
└── components/
    ├── ActiveFilterChips.test.tsx
    ├── CargoCard.test.tsx
    ├── EmptyState.test.tsx
    ├── Header.test.tsx
    ├── LanguageSelector.test.tsx
    ├── LoginForm.test.tsx
    ├── NewPostsBanner.test.tsx
    ├── PostDetailDialog.test.tsx
    ├── SearchBar.test.tsx
    └── SortDropdown.test.tsx
```

---

## Linting

Run ESLint across the entire project:

```bash
npm run lint
```

The ESLint configuration is in `eslint.config.js` and includes TypeScript and React-specific rules.

---

## Docker

The app ships with a multi-stage Dockerfile (Node build → Nginx serve) and a Docker Compose file.

### Build and Run with Docker Compose

```bash
docker compose up -d --build
```

The UI is served at **http://localhost:3000**.

### Set the Backend URL

The `VITE_API_URL` is baked into the JS bundle at build time. Pass it as a build arg:

```yaml
# docker-compose.yml
services:
  yukhub-ui:
    build:
      args:
        VITE_API_URL: https://api.yukhub.example.com
```

Or via CLI:

```bash
docker compose build --build-arg VITE_API_URL=https://api.yukhub.example.com
docker compose up -d
```

### Stop

```bash
docker compose down
```

### Rebuild After Code Changes

```bash
docker compose up -d --build
```

### View Logs

```bash
docker compose logs -f yukhub-ui
```

### Files

| File               | Purpose                                            |
|--------------------|----------------------------------------------------|
| `Dockerfile`       | Multi-stage build (Node 20 → Nginx 1.27-alpine)   |
| `docker-compose.yml`| Compose service definition                        |
| `nginx.conf`       | Nginx config (gzip, SPA fallback, asset caching)  |
| `.dockerignore`    | Excludes node_modules, dist, .git from build context|

---

## Connecting to the Backend

The UI expects a backend API at the URL defined by `VITE_API_URL`.

### API Endpoints Used

| Method | Endpoint                        | Description                     |
|--------|----------------------------------|---------------------------------|
| POST   | `/api/v1/auth/login`            | Login (returns httpOnly cookie) |
| POST   | `/api/v1/auth/logout`           | Logout (clears cookie)          |
| GET    | `/api/v1/posts`                 | List cargo posts (paginated)    |
| GET    | `/api/v1/posts/:id`             | Get single post details         |
| GET    | `/api/v1/saved-searches`        | List saved search filters       |
| POST   | `/api/v1/saved-searches`        | Create a saved search           |
| DELETE | `/api/v1/saved-searches/:id`    | Delete a saved search           |
| GET    | `/api/v1/posts/stream` (SSE)    | Real-time new post notifications|

### Authentication Flow

1. User submits username/password on the Login page
2. Backend responds with user data and sets an **httpOnly JWT cookie**
3. All subsequent API requests include the cookie automatically (`withCredentials: true`)
4. On `401` responses, the client clears auth state and redirects to `/login`

### CORS Configuration

The backend must allow:
- **Origin:** The frontend URL (e.g., `http://localhost:5173`)
- **Credentials:** `true` (for httpOnly cookies)
- **Methods:** `GET, POST, DELETE, OPTIONS`
- **Headers:** `Content-Type`

Example backend CORS config (FastAPI):
```python
from fastapi.middleware.cors import CORSMiddleware

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
```

### Running Without a Backend

The UI will show a login page. Without a running backend, login will fail with a network error. To develop the UI independently, you can mock the API using tools like [MSW (Mock Service Worker)](https://mswjs.io/).

---

## Authentication

- **Auth state** is stored in a Zustand store persisted to **sessionStorage** (key: `yukhub-auth`)
- Closing the browser tab clears the session
- The JWT token itself is stored as an **httpOnly cookie** (managed by the backend, not accessible to JavaScript)

---

## Internationalization (i18n)

The app supports three languages:

| Code | Language    |
|------|------------|
| `ru` | Russian (default / fallback) |
| `uz` | Uzbek      |
| `en` | English    |

### How It Works

- Uses `react-i18next` with lazy-loaded translation files
- Language preference is saved to **localStorage** (key: `yukhub-lang`)
- Translation files are located in `public/locales/{lng}/translation.json`
- Language can be changed via the language selector in the header/sidebar

### Adding a New Language

1. Create `public/locales/{code}/translation.json` (copy from an existing one)
2. Translate all keys
3. Add the language code to `supportedLngs` in `src/lib/i18n.ts`
4. Add a button for it in `src/components/layout/LanguageSelector.tsx`

---

## Project Structure

```
yukhub-ui/
├── .env                        # Environment variables
├── index.html                  # HTML entry point
├── package.json                # Dependencies and scripts
├── vite.config.ts              # Vite configuration (build, aliases, plugins)
├── vitest.config.ts            # Vitest configuration (test environment)
├── tsconfig.json               # Root TypeScript config
├── tsconfig.app.json           # App TypeScript config (path aliases)
├── tsconfig.node.json          # Node/tooling TypeScript config
├── eslint.config.js            # ESLint configuration
├── public/
│   └── locales/                # Translation files (loaded at runtime)
│       ├── ru/translation.json
│       ├── uz/translation.json
│       └── en/translation.json
├── docs/
│   ├── 01_ui_requirements.md   # Functional & non-functional requirements
│   ├── 02_ui_hld.md            # High-level design
│   └── 03_ui_lld.md            # Low-level design
└── src/
    ├── main.tsx                # App entry point (providers, router)
    ├── index.css               # Tailwind CSS imports & global styles
    ├── router.tsx              # React Router config (public/protected routes)
    ├── types/
    │   └── index.ts            # TypeScript interfaces (CargoPost, User, etc.)
    ├── api/
    │   ├── axios.ts            # Axios instance (baseURL, interceptors)
    │   ├── auth.ts             # Login/logout API calls
    │   ├── posts.ts            # Posts API calls (list, detail)
    │   └── savedSearches.ts    # Saved searches CRUD
    ├── stores/
    │   ├── authStore.ts        # Auth state (Zustand, sessionStorage)
    │   └── filterStore.ts      # Filter/sort state (Zustand, in-memory)
    ├── lib/
    │   ├── i18n.ts             # i18next initialization
    │   ├── constants.ts        # Regions, cargo types, truck types, etc.
    │   └── formatters.ts       # Date, number, weight, price formatters
    ├── hooks/
    │   ├── usePosts.ts         # Infinite query for cargo posts
    │   ├── useSavedSearches.ts # Queries & mutations for saved searches
    │   └── useNewPosts.ts      # SSE hook for real-time notifications
    ├── components/
    │   ├── layout/             # AppLayout, Header, Sidebar, LanguageSelector
    │   ├── auth/               # LoginForm
    │   ├── posts/              # CargoCard, CargoPostList, PostDetailDialog,
    │   │                       #   NewPostsBanner, EmptyState
    │   ├── filters/            # FilterPanel, MultiSelect, DateRangePicker,
    │   │                       #   WeightRange, PriceRange, ActiveFilterChips
    │   ├── search/             # SearchBar, SortDropdown
    │   └── savedSearches/      # SavedSearchesPanel, SaveSearchDialog,
    │                           #   SavedSearchItem
    ├── pages/
    │   ├── LoginPage.tsx       # Login page
    │   └── DashboardPage.tsx   # Main dashboard (filters + post list)
    └── __tests__/              # Unit tests (Vitest + Testing Library)
```

---

## Key Technologies

| Library                | Purpose                                        |
|------------------------|-------------------------------------------------|
| React 19               | UI framework                                    |
| TypeScript 5.9         | Static typing                                   |
| Vite 8                 | Build tool & dev server                         |
| Tailwind CSS 4         | Utility-first CSS                               |
| React Router 7         | Client-side routing                             |
| Zustand                | Lightweight state management                    |
| TanStack React Query   | Server state, caching, infinite scroll          |
| Axios                  | HTTP client with interceptors                   |
| react-i18next          | Internationalization (3 languages)              |
| React Hook Form + Zod  | Form handling & validation                      |
| Vitest                 | Unit test runner                                |
| Testing Library        | Component testing utilities                     |

---

## Troubleshooting

### `npm install` fails

- Ensure you are using Node.js >= 18
- Delete `node_modules` and `package-lock.json`, then retry:
  ```bash
  rm -rf node_modules package-lock.json
  npm install
  ```

### Dev server won't start

- Check if port 5173 is already in use. Try a different port:
  ```bash
  npx vite --port 3000
  ```

### Login fails with network error

- Verify the backend is running at the URL in `.env` (`VITE_API_URL`)
- Check CORS is configured on the backend to allow the frontend origin
- Ensure `withCredentials` is supported (the backend must send `Access-Control-Allow-Credentials: true`)

### Tests fail after pulling new code

- Run `npm install` to ensure dependencies are up to date
- Clear the Vitest cache:
  ```bash
  npx vitest run --clearCache
  ```

### Build warns about large chunk size

- The main JS bundle (~540 KB) triggers Vite's chunk size warning. To reduce it, consider:
  - Enabling code splitting with `React.lazy()` for page-level components
  - Adding `build.rollupOptions.output.manualChunks` in `vite.config.ts`

### Styles not applying

- Ensure `@import "tailwindcss"` is present in `src/index.css` (Tailwind v4 syntax)
- Restart the dev server after config changes

---

## NPM Scripts Reference

| Command               | Description                                      |
|-----------------------|--------------------------------------------------|
| `npm run dev`         | Start development server with HMR                |
| `npm run build`       | Type-check + production build → `dist/`          |
| `npm run preview`     | Serve production build locally                   |
| `npm test`            | Run all tests once                               |
| `npm run test:watch`  | Run tests in watch mode                          |
| `npm run test:coverage`| Run tests with coverage report                  |
| `npm run lint`        | Run ESLint on all files                          |
