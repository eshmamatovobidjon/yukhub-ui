# YukHub — UI Requirements

## 1. Functional Requirements

### FR-UI-01 Authentication
- The user must be able to log in with a username and password.
- On successful login, the app stores a JWT token and redirects to the dashboard.
- On token expiry the user is redirected to the login screen; unsaved filter state is preserved in `sessionStorage` so it is not lost.
- There is no self-registration. Accounts are created by the YukHub administrator.

### FR-UI-02 Dashboard — Cargo Post List
- The dashboard displays all active cargo posts collected within the last 15 days (configurable per deployment).
- Each **card** shows the following fields at a glance:
  - Origin region → Destination region (with raw city names below)
  - Cargo type and weight (kg) / volume (m³) when available
  - Truck type required and tonnage when available
  - Pickup date when available
  - Price (USD and raw string) when available
  - Posted date and Telegram group name
  - Contact phone number (tap-to-call on mobile)
- Cards are sorted by **posted date descending** by default (newest first).
- The list supports **infinite scroll** (load 30 cards at a time).
- A **total count** of matching posts is displayed above the list.
- Each card has a **"Details"** button that opens the detail dialog (FR-UI-04).
- Each card has a **"View in Telegram"** button that opens the original message in Telegram.

### FR-UI-03 Search, Filter, and Sort
- A persistent **filter panel** is available on the left side (collapsible on mobile).
- Filters available:
  | Filter | Input type |
  |---|---|
  | Origin region | Multi-select dropdown |
  | Destination region | Multi-select dropdown |
  | Cargo type | Multi-select dropdown |
  | Truck type | Multi-select dropdown |
  | Date range (posted_at) | Date range picker |
  | Min weight (kg) | Number input |
  | Max weight (kg) | Number input |
  | Price range (USD) | Dual-handle range slider |
  | Has phone number | Toggle |
- A **free-text search** box is displayed at the top of the page; it searches across `original_text`, `origin_raw`, `dest_raw`, and `cargo_type`.
- **Sort** options available via a dropdown: Newest first, Oldest first, Price low→high, Price high→low, Weight high→low.
- Active filters are shown as removable **chips/tags** directly below the search bar.
- A **"Clear all filters"** link resets all filters and search at once.
- Filter state is reflected in the URL query string so links can be shared.

### FR-UI-04 Post Detail Dialog
- Clicking "Details" on a card opens a modal dialog.
- The dialog displays all extracted fields in a structured layout (two-column grid on desktop).
- The full **original Telegram message** is shown in a read-only text area with monospace font, preserving line breaks and emojis.
- A **"Open in Telegram"** button is prominently placed inside the dialog; it opens `https://t.me/{group_username}/{message_id}` in a new tab.
- The dialog can be closed with the Escape key or a close button.

### FR-UI-05 Saved Searches
- A user can save the current filter + search state as a named saved search.
- Saved searches are listed in a **"My Searches"** panel accessible from the sidebar.
- Clicking a saved search applies all its filters instantly.
- The user can delete any saved search.
- Saved searches are stored per user (server-side), so they persist across devices and sessions.
- Maximum 20 saved searches per user.

### FR-UI-07 Real-Time New Post Notifications (SSE)
- The UI must maintain a persistent SSE connection to `GET /api/v1/posts/stream` while the dashboard is open.
- When the server pushes a new post event, the UI increments a counter of new posts received since the last page load or last manual refresh.
- A dismissible notification banner is displayed at the top of the post list when the counter is ≥ 1:
  ```
  🔔  3 новых объявления  [ Показать ]
  ```
  The banner text uses the active language (i18n key `posts.newPosts`).
- Clicking **"Показать"** / **"Ko'rsatish"** / **"Show"**:
  1. Resets the new-post counter to zero.
  2. Scrolls the list to the top.
  3. Triggers a TanStack Query refetch of the first page.
  4. Dismisses the banner.
- Dismissing the banner with **✕** resets the counter without refreshing the list.
- The SSE connection is automatically reconnected if the browser loses and regains the connection (EventSource handles this natively).
- If the user has active filters set, the new-post counter only increments when the incoming post matches those filters (checked client-side against the filter state).
- The SSE connection is closed when the user navigates away from the dashboard or logs out.
- The UI must be fully usable on desktop (≥1280 px), tablet (≥768 px), and mobile (≥360 px).
- On mobile, the filter panel is hidden behind a "Filters" drawer button.
- On mobile, cards stack to a single column.

---

## 2. Non-Functional Requirements

### NFR-UI-01 Performance
- Initial page load (First Contentful Paint) under 2 seconds on a standard broadband connection.
- Filter changes must reflect updated results within 500 ms of the last user input (debounced 300 ms).
- Infinite scroll must load the next page within 400 ms.

### NFR-UI-02 Usability
- The interface must be operable without any training or manual.
- All interactive elements must have a minimum touch target of 44 × 44 px.
- Error states (network failure, empty results) must show clear, human-readable messages in Russian.
- Loading states must be shown for every async operation (skeleton cards, spinner).

### NFR-UI-03 Internationalisation (i18n)
- The UI must support three languages: **Russian (ru)**, **Uzbek (uz)**, and **English (en)**.
- The user can switch language at any time using a language selector in the header. The selected language is persisted in `localStorage` and applied on next visit.
- The default language on first visit is determined by the browser's `navigator.language`:
  - `ru-*` → Russian
  - `uz-*` → Uzbek
  - anything else → English
- Every UI string — labels, buttons, error messages, tooltips, empty states, placeholders — must exist in all three translation files. No hardcoded strings in components.
- Dates are displayed in `DD.MM.YYYY` format across all locales.
- Numbers use a space as thousands separator and a period as decimal separator (consistent across locales for this domain).
- The `original_text` field from Telegram is always shown as-is (no translation attempted).
- Region names and cargo/truck type labels must be translated in all three languages (e.g. "Ташкент" / "Toshkent" / "Tashkent").

### NFR-UI-04 Security
- The JWT token is stored in `httpOnly` cookie (not `localStorage`) to mitigate XSS.
- All API requests include the token; requests without a valid token receive a 401 and trigger redirect to login.
- No sensitive data (password, token payload) is logged to the browser console.

### NFR-UI-05 Browser Support
- Chrome 110+, Firefox 110+, Safari 16+, Edge 110+.
- No support required for Internet Explorer.

### NFR-UI-06 Accessibility
- Colour contrast ratio must meet WCAG 2.1 AA.
- All modals must trap focus and be closable via keyboard.
- Form inputs must have visible labels.
