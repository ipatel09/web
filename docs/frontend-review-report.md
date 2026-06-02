# Frontend Architecture Review Report

> **Review Date:** June 2, 2026  
> **Scope:** Frontend structure only — pages, components, hooks, contexts, services, utils, layouts, routes  
> **Reference:** `docs/architecture.md` Section 1 (Folder Structure) and Section 4 (Component Hierarchy)

---

## 1. Architecture Compliance

### Folder Structure Match

| Category | Architecture Specifies | Generated | Status |
|---|---|---|---|
| `routes/` | `public.jsx` + `admin.jsx` | Only `public.jsx` (all routes combined) | ⚠️ Missing `admin.jsx` |
| `layouts/` | `PublicLayout`, `AdminLayout`, `AuthLayout` | ✅ All 3 present | ✅ |
| `pages/public/` | 8 pages (Home, About, Products, ProductDetail, Contact, Privacy, Terms, NotFound) | ✅ All 8 present | ✅ |
| `pages/admin/` | 5 pages (Login, Dashboard, AdminProducts, Inquiries, Settings) | ✅ All 5 present | ✅ |
| `components/ui/` | 9 primitives (Button, Input, Select, Textarea, Card, Modal, Spinner, Badge, Table) | ✅ All 9 present | ✅ |
| `components/shared/` | 12 composites | ✅ All 12 present | ✅ |
| `components/admin/` | 6 composites | ✅ All 6 present | ✅ |
| `hooks/` | 5 hooks | ✅ All 5 present | ✅ |
| `contexts/` | 2 contexts | ✅ All 2 present | ✅ |
| `services/` | 5 modules | ✅ All 5 present | ✅ |
| `utils/` | 2 files | ✅ All 2 present | ✅ |

**Finding 1:** `routes/admin.jsx` is missing. The architecture defines separate `public.jsx` and `admin.jsx` route files. Currently all routes (public + admin) live in `public.jsx`. This is functionally correct but deviates from the documented structure.

---

## 2. Duplicate or Unnecessary Components

### Files Checked

| Component | Status | Notes |
|---|---|---|
| `ContactForm.jsx` | ⚠️ Possibly unused | Architecture shows `InquiryForm` used on both ContactPage and ProductDetailPage. `ContactForm` is not imported or used anywhere. If it's meant to replace `InquiryForm` on the ContactPage, one is redundant. |
| `InquiryForm.jsx` | ✅ Used | Referenced in ProductDetailPage architecture. |
| All other components | ✅ Unique | No duplicates found. |

**Finding 2:** `ContactForm.jsx` and `InquiryForm.jsx` overlap in purpose. The architecture uses only `InquiryForm`. `ContactForm.jsx` should either be removed or have a distinct purpose documented.

---

## 3. Reusable UI Component Usage

### Current State

All page skeletons (`HomePage.jsx`, `AboutPage.jsx`, etc.) use plain `<h1>` and `<div>` elements instead of importing UI primitives (`Card`, `Button`, `Badge`, `Table`, etc.). This is expected for skeleton pages with no business logic.

### Components Not Currently Using UI Primitives (Should Use When Implementing)

| Current File | Uses Plain Element Instead Of | Should Use |
|---|---|---|
| `StatCard.jsx` | `<div className="bg-white rounded-lg shadow p-6">` | `Card` component |
| `RecentInquiriesTable.jsx` | Plain `<div>` table structure | `Table` component |
| `RecentInquiriesTable.jsx` | `<p className="text-gray-500">` empty state | Could use `Badge` for status |
| `HeroSection.jsx` | Plain `<button>` (CTA) | `Button` component |
| `Navbar.jsx` | No mobile menu toggle component | Add responsive `MobileMenuToggle` |
| `Sidebar.jsx` | Active state styling inline | Could use `Badge` for unread inquiries count |

**Finding 3:** The UI primitives (`Button`, `Input`, `Textarea`, `Select`, `Card`, `Modal`, `Spinner`, `Badge`, `Table`) are all properly created and exported but not yet imported/used by any page or composite component. This is expected for a scaffold but should be applied when implementing features.

---

## 4. Layout Structure Verification

### PublicLayout

| Architecture Spec | Generated | Status |
|---|---|---|
| Navbar (Logo, NavLinks, MobileMenuToggle) | ✅ Navbar with Logo + 4 nav links | ✅ |
| WhatsAppButton (floating, fixed bottom-right) | ✅ Component present in layout | ✅ |
| `<Outlet />` (page content) | ✅ Correct | ✅ |
| Footer (CompanyInfo, QuickLinks, ContactInfo, SocialLinks, CopyrightBar) | ✅ Present with 4-column grid + copyright | ✅ |
| ScrollToTop | ✅ Present as first child | ✅ |
| Mobile menu toggle | ⚠️ Not implemented | Architecture mentions it but skeleton doesn't have it yet |

### AdminLayout

| Architecture Spec | Generated | Status |
|---|---|---|
| ProtectedRoute (redirect to login if unauthorized) | ✅ Via `useAuth()` check → `<Navigate to="/admin/login">` | ✅ |
| Loading state | ✅ Spinner shown while auth loads | ✅ |
| Sidebar | ✅ With Dashboard, Products, Inquiries, Settings links | ✅ |
| TopBar | ✅ With admin name + logout button | ✅ |
| `<Outlet />` | ✅ Page content area with gray background | ✅ |

### AuthLayout

| Architecture Spec | Generated | Status |
|---|---|---|
| Redirect to dashboard if already logged in | ✅ `<Navigate to="/admin/dashboard">` | ✅ |
| Loading state | ✅ Spinner shown while auth loads | ✅ |
| Minimal centered layout | ✅ `flex items-center justify-center bg-gray-100` | ✅ |
| Outlet for LoginPage | ✅ | ✅ |

---

## 5. React Router Structure

### Route Tree vs Generated (`routes/public.jsx`)

| Route | Component | Architecture Matches | Status |
|---|---|---|---|
| `/` | HomePage | ✅ | ✅ |
| `/about` | AboutPage | ✅ | ✅ |
| `/products` | ProductsPage | ✅ | ✅ |
| `/products/:slug` | ProductDetailPage | ✅ | ✅ |
| `/contact` | ContactPage | ✅ | ✅ |
| `/privacy-policy` | PrivacyPolicyPage | ✅ | ✅ |
| `/terms` | TermsPage | ✅ | ✅ |
| `*` | NotFoundPage | ✅ | ✅ |
| `/admin/login` | LoginPage (AuthLayout) | ✅ | ✅ |
| `/admin` | DashboardPage (AdminLayout) | ✅ | ✅ |
| `/admin/dashboard` | DashboardPage | ✅ | ✅ |
| `/admin/products` | AdminProductsPage | ✅ | ✅ |
| `/admin/products/new` | AdminProductsPage | ✅ | ✅ |
| `/admin/products/:id` | AdminProductsPage | ✅ | ✅ |
| `/admin/inquiries` | InquiriesPage | ✅ | ✅ |
| `/admin/settings` | SettingsPage | ✅ | ✅ |

**All 13 routes match the architecture.** ✅

### Router Setup

- `createBrowserRouter` used (correct for Vite SPA) ✅
- `RouterProvider` wraps the router ✅
- Routes are grouped by layout (`PublicLayout`, `AuthLayout`, `AdminLayout`) ✅
- `App.jsx` wraps everything in `AuthProvider` → `SiteSettingsProvider` → `AppRouter` ✅
- Catch-all `*` route is last child of PublicLayout (correct — shows 404 inside the layout shell) ✅

---

## 6. Folder Naming Consistency

| Aspect | Convention | Status |
|---|---|---|
| Component files | PascalCase (`Button.jsx`, `Navbar.jsx`) | ✅ |
| Hook files | camelCase with `use` prefix (`useAuth.js`) | ✅ |
| Service files | kebab-case with `.service` suffix (`auth.service.js`) | ✅ |
| Context files | PascalCase (`AuthContext.jsx`) | ✅ |
| Utility files | kebab-case (`constants.js`, `helpers.js`) | ✅ |
| Layout files | PascalCase (`PublicLayout.jsx`) | ✅ |
| Page files | PascalCase (`HomePage.jsx`) | ✅ |
| Route files | kebab-case (`public.jsx`) | ✅ |
| CSS file | kebab-case (`index.css`) | ✅ |

**All naming consistent.** ✅

---

## 7. Additional Observations

### 7.1 WhatsAppButton Not Integrated with SiteSettings

The `WhatsAppButton.jsx` has `const phoneNumber = '';` hardcoded. It uses `useSiteSettings()` correctly but the current code doesn't extract the number from settings. Will need integration when SiteSettingsContext is fully wired.

### 7.2 AuthContext Token Refresh Missing

The `AuthContext.jsx` stores the token in `localStorage` but doesn't validate it on page load. The `useEffect` sets `loading = false` regardless of token validity. A real implementation should verify the token with the backend on mount.

### 7.3 SEOHead Uses Direct DOM Manipulation

The `SEOHead.jsx` directly sets `document.title` and `meta` tag content via `useEffect`. The architecture doesn't specify a library, but `react-helmet-async` was mentioned in earlier iterations and would be more idiomatic. Current approach is functional but basic.

### 7.4 Backend Route Sync

All 5 frontend service modules (`auth.service.js`, `products.service.js`, `inquiries.service.js`, `settings.service.js`) correctly reference endpoints that match the backend route structure (`/api/v1/...`). Verified in previous review.

---

## 8. Summary of Findings

### Critical Issues
None.

### Moderate Issues
1. **Missing `routes/admin.jsx`** — Architecture specifies separate route files. Should be created and routes split.
2. **`ProductGrid.jsx` renders empty `<div>` elements** instead of `ProductCard` components. The architecture states ProductGrid renders ProductCard. Current skeleton uses empty divs — needs `ProductCard` imported and rendered.
3. **`ContactForm.jsx` is unused and duplicates `InquiryForm.jsx`** — Architecture only references `InquiryForm`. `ContactForm.jsx` has no imports and should be removed.

### Minor Issues
4. **`NotFoundPage.jsx` skeleton doesn't match architecture spec** — Architecture says: 404 Heading → Friendly Message → Back to Home Button. Skeleton just has `<h1>NotFoundPage</h1>`.
5. **Footer columns are structurally empty** — Four `<h3>` headers (Company, Quick Links, Contact, Follow Us) with no content beneath. Architecture specifies CompanyInfo, QuickLinks, ContactInfo, SocialLinks. Should have placeholder list elements.
6. **UI primitives not yet used** — `Button`, `Card`, `Table`, `Badge`, `Input`, `Textarea`, `Select` are correctly created but not imported/used by any pages or composites (e.g. `TopBar.jsx` uses plain `<button>` instead of `Button`, `StatCard.jsx` uses plain `<div>` instead of `Card`). Apply during implementation.
7. **`WhatsAppButton.jsx`** phone number is hardcoded as empty string — needs `useSiteSettings()` hook integration.
8. **`Sidebar.jsx` missing unread inquiries badge** — Architecture mentions `Inquiries (icon + label + unread badge)` but sidebar has just a plain text link.

### Recommendations

| Priority | Recommendation |
|---|---|
| High | Create `routes/admin.jsx` per architecture spec |
| Medium | Remove `ContactForm.jsx` (unnecessary duplicate) |
| Medium | Fix `ProductGrid.jsx` to render `ProductCard` components |
| Low | Pre-wire `WhatsAppButton.jsx` with `useSiteSettings()` |
| Low | Add placeholder content to Footer columns |
| Low | Consider `react-helmet-async` for SEOHead when implementing |

---

## 9. File Count Summary

| Category | Count |
|---|---|
| Page files | 13 |
| UI primitive components | 9 |
| Shared components | 12 |
| Admin components | 6 |
| Layout components | 3 |
| Context providers | 2 |
| Custom hooks | 5 |
| Service modules | 5 |
| Utility files | 2 |
| Route files | 1 (should be 2) |
| Entry/config files | 5 |
| **Total frontend files** | **63** |
