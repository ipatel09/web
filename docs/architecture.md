# Exporter Company Website — Project Architecture (Final)

> **Author:** Senior Software Architect  
> **Date:** June 2, 2026  
> **Stack:** React + Vite + Tailwind CSS | Node.js + Express | MongoDB Atlas | JWT | Gmail API  
> **Design principle:** Lean, maintainable, JavaScript only, optimized for infrequent updates

---

## Table of Contents

1. [Folder Structure](#1-folder-structure)
2. [Database Schema](#2-database-schema)
3. [API Design](#3-api-design)
4. [Component Hierarchy](#4-component-hierarchy)
5. [Development Roadmap](#5-development-roadmap)
6. [Architecture Review Summary](#6-architecture-review-summary)

---

## 1. Folder Structure

```
web/
├── .env                          # Environment variables (gitignored)
├── .env.example                  # Environment variable template
├── .gitignore
├── package.json                  # Root workspace config (npm workspaces)
│
├── frontend/                     # React + Vite SPA
│   ├── index.html
│   ├── vite.config.js
│   ├── tailwind.config.js
│   ├── postcss.config.js
│   ├── package.json
│   ├── public/
│   │   ├── favicon.ico
│   │   └── products/             # Product images stored locally
│   │       ├── dehydrated-onion.jpg
│   │       ├── dehydrated-garlic.jpg
│   │       ├── cumin-seeds.jpg
│   │       └── ...
│   └── src/
│       ├── main.jsx              # Entry point
│       ├── App.jsx               # Root component with RouterProvider
│       ├── index.css             # Tailwind directives + global styles
│       │
│       ├── routes/
│       │   ├── public.jsx        # Public route definitions
│       │   └── admin.jsx         # Admin route definitions
│       │
│       ├── layouts/
│       │   ├── PublicLayout.jsx   # Header + Footer + WhatsApp button wrapper
│       │   ├── AdminLayout.jsx    # Sidebar + TopBar wrapper
│       │   └── AuthLayout.jsx     # Minimal layout (login page)
│       │
│       ├── pages/
│       │   ├── public/
│       │   │   ├── HomePage.jsx
│       │   │   ├── AboutPage.jsx
│       │   │   ├── ProductsPage.jsx
│       │   │   ├── ProductDetailPage.jsx
│       │   │   ├── ContactPage.jsx
│       │   │   ├── PrivacyPolicyPage.jsx
│       │   │   ├── TermsPage.jsx
│       │   │   └── NotFoundPage.jsx          # 404 catch-all
│       │   └── admin/
│       │       ├── LoginPage.jsx
│       │       ├── DashboardPage.jsx
│       │       ├── AdminProductsPage.jsx
│       │       ├── InquiriesPage.jsx
│       │       └── SettingsPage.jsx
│       │
│       ├── components/
│       │   ├── ui/               # Reusable primitives (atoms)
│       │   │   ├── Button.jsx
│       │   │   ├── Input.jsx
│       │   │   ├── Select.jsx
│       │   │   ├── Textarea.jsx
│       │   │   ├── Card.jsx
│       │   │   ├── Modal.jsx
│       │   │   ├── Spinner.jsx
│       │   │   ├── Badge.jsx
│       │   │   └── Table.jsx
│       │   ├── shared/           # Domain-agnostic composites
│       │   │   ├── Navbar.jsx
│       │   │   ├── Footer.jsx
│       │   │   ├── WhatsAppButton.jsx        # Floating WhatsApp chat button
│       │   │   ├── HeroSection.jsx
│       │   │   ├── ProductCard.jsx
│       │   │   ├── ProductGrid.jsx
│       │   │   ├── ContactForm.jsx
│       │   │   ├── InquiryForm.jsx
│       │   │   ├── ImageGallery.jsx
│       │   │   ├── Breadcrumbs.jsx
│       │   │   ├── SEOHead.jsx
│       │   │   └── ScrollToTop.jsx
│       │   └── admin/            # Admin-specific composites
│       │       ├── Sidebar.jsx
│       │       ├── TopBar.jsx
│       │       ├── StatCard.jsx
│       │       ├── RecentInquiriesTable.jsx
│       │       ├── ProductForm.jsx
│       │       └── SettingsForm.jsx
│       │
│       ├── hooks/                # Custom React hooks
│       │   ├── useAuth.js
│       │   ├── useProducts.js
│       │   ├── useInquiries.js
│       │   ├── useSiteSettings.js
│       │   └── useForm.js
│       │
│       ├── contexts/             # React Context providers
│       │   ├── AuthContext.jsx
│       │   └── SiteSettingsContext.jsx
│       │
│       ├── services/             # API client modules
│       │   ├── api.js            # Axios instance with auth interceptor
│       │   ├── auth.service.js
│       │   ├── products.service.js
│       │   ├── inquiries.service.js
│       │   └── settings.service.js
│       │
│       └── utils/
│           ├── constants.js
│           └── helpers.js
│
└── backend/                      # Node.js + Express API
    ├── package.json
    ├── nodemon.json
    │
    └── src/
        ├── index.js              # Express app bootstrap
        ├── app.js                # Express app configuration
        ├── config/
        │   ├── db.js             # MongoDB/Mongoose connection
        │   ├── env.js            # Environment variable loader
        │   ├── jwt.js            # JWT secret & expiry config
        │   └── gmail.js          # Gmail API OAuth2 config
        │
        ├── models/               # Mongoose schemas (4 collections)
        │   ├── Admin.js
        │   ├── Product.js
        │   ├── Inquiry.js
        │   └── SiteSetting.js
        │
        ├── routes/
        │   ├── index.js          # Route aggregator
        │   ├── auth.routes.js
        │   ├── products.routes.js
        │   ├── inquiries.routes.js
        │   └── settings.routes.js
        │
        ├── controllers/
        │   ├── auth.controller.js
        │   ├── products.controller.js
        │   ├── inquiries.controller.js
        │   └── settings.controller.js
        │
        ├── middleware/
        │   ├── auth.middleware.js        # JWT verification
        │   ├── validate.middleware.js    # Request validation
        │   ├── error.middleware.js       # Global error handler
        │   └── rateLimiter.middleware.js # Rate limiting
        │
        ├── services/             # Business logic layer
        │   ├── auth.service.js
        │   ├── products.service.js
        │   ├── inquiries.service.js
        │   ├── email.service.js   # Gmail API integration
        │   └── settings.service.js
        │
        ├── validators/           # Request validation
        │   ├── auth.validator.js
        │   ├── product.validator.js
        │   ├── inquiry.validator.js
        │   └── settings.validator.js
        │
        └── utils/
            ├── logger.js
            ├── AppError.js        # Custom error class
            ├── catchAsync.js      # Async error wrapper
            └── seed.js            # Database seeder script
```

### Folder Structure Rationale

| Decision | Rationale |
|---|---|
| **Monorepo (`npm workspaces`)** | Single `npm install`, shared configs, easy setup. |
| **JavaScript (no TypeScript)** | Reduces build tooling complexity. Keeps the project accessible for infrequent maintenance. |
| **`frontend/public/products/`** | Local static images served directly by Vite. No external storage or upload service needed. Images added manually alongside the database entry. |
| **Layered backend (routes → controllers → services → models)** | Clear separation of concerns — each layer has a single responsibility. |
| **No Upload API / Multer** | Product images placed directly into `public/products/` by the developer. Admin form references image paths as text strings. |
| **No categories collection** | Category is a simple string field on the Product document. Eliminates entire CRUD surface. |
| **WhatsAppButton component** | Floating button on all public pages opens direct WhatsApp chat. Number sourced from SiteSettings. |
| **NotFoundPage at route `*`** | Catch-all 404 page with friendly message and "Back to Home" button. |

---

## 2. Database Schema

### Entity Relationship Diagram

```
┌──────────────┐     ┌──────────────────────────────────┐
│    Admin     │     │            Product                │
├──────────────┤     ├──────────────────────────────────┤
│ _id          │     │ _id                              │
│ email        │     │ name                             │
│ passwordHash │     │ slug                             │
│ name         │     │ category                         │
│ createdAt    │     │ shortDescription                 │
│ updatedAt    │     │ description                      │
└──────────────┘     │ packaging                        │
                     │ applications ["Food Industry"]    │
        │            │ specifications (key-value)        │
        │            │ images ["/products/x.jpg"]        │
        │            │ isActive                          │
        │            │ isFeatured                        │
        │            │ metaTitle                         │
        │            │ metaDescription                   │
        │            │ createdAt                         │
        │            │ updatedAt                         │
        │            └────────────────┬─────────────────┘
        │                             │
        │  Email notification          │
        │  sent on new inquiry         │
        │                             ▼
        │            ┌──────────────────────────────────┐
        │            │            Inquiry                │
        │            ├──────────────────────────────────┤
        └───────────►│ _id                              │
                     │ companyName                      │
                     │ contactName                      │
                     │ email                            │
                     │ phone                            │
                     │ country                          │
                     │ productName                      │
                     │ subject                          │
                     │ message                          │
                     │ quantity                         │
                     │ status [new/contacted/quoted/closed]
                     │ notes (admin)                    │
                     │ createdAt                        │
                     │ updatedAt                        │
                     └──────────────────────────────────┘

┌──────────────────────────────────────────┐
│              SiteSetting                  │
│  (single document — singleton pattern)    │
├──────────────────────────────────────────┤
│ _id                                      │
│ companyName                              │
│ address                                  │
│ phone                                    │
│ email                                    │
│ whatsapp                                 │
│ heroTitle                                │
│ heroSubtitle                             │
│ heroImage                                │
│ siteTitle                                │
│ metaDescription                          │
│ keywords                                 │
│ footerText                               │
│ privacyPolicy                            │
│ termsAndConditions                       │
│ createdAt                                │
│ updatedAt                                │
└──────────────────────────────────────────┘
```

### Collections Detail

#### 2.1 `admins`

Stores admin accounts. Seeded on first deployment — no registration endpoint.

```
{
  _id: ObjectId,
  email: { type: String, required: true, unique: true },
  passwordHash: { type: String, required: true },
  name: { type: String, required: true },
  createdAt: ISODate,
  updatedAt: ISODate
}
```

**Indexes:** `email` — unique

---

#### 2.2 `products`

The core entity. Includes packaging and applications for exporter use cases.

```
{
  _id: ObjectId,
  name: { type: String, required: true },
  slug: { type: String, required: true, unique: true },
  category: { type: String, required: true },
  shortDescription: { type: String },
  description: { type: String },                               // plain text
  packaging: { type: String },                                 // e.g. "25kg PP Bag"
  applications: { type: [String], default: [] },                // e.g. ["Food Industry", "Seasoning"]
  specifications: { type: Map, of: String, default: {} },
  images: { type: [String], default: [] },                     // ["/products/dehydrated-onion.jpg"]
  isActive: { type: Boolean, default: true },
  isFeatured: { type: Boolean, default: false },
  metaTitle: { type: String },
  metaDescription: { type: String },
  createdAt: ISODate,
  updatedAt: ISODate
}
```

**Indexes:**
- `slug` — unique
- `category` + `isActive` — compound (for category filtering)
- `isFeatured` + `isActive` — compound (for homepage featured section)

---

#### 2.3 `inquiries`

Contact form / quote requests submitted by site visitors.

```
{
  _id: ObjectId,
  companyName: { type: String, required: true },
  contactName: { type: String, required: true },
  email: { type: String, required: true },
  phone: { type: String },
  country: { type: String },                                   // e.g. "United States"
  productName: { type: String },
  subject: { type: String, required: true },
  message: { type: String, required: true },
  quantity: { type: Number },
  status: {
    type: String,
    enum: ["new", "contacted", "quoted", "closed"],
    default: "new"
  },
  notes: { type: String },
  createdAt: ISODate,
  updatedAt: ISODate
}
```

**Indexes:**
- `status` + `createdAt` — compound (for admin sorting)

**Side effect:** On creation, the backend sends an email to the admin via Gmail API.

---

#### 2.4 `sitesettings`

Singleton document — holds all configurable site content in a single document.

```
{
  _id: ObjectId,
  companyName: { type: String, default: "" },
  address: { type: String, default: "" },
  phone: { type: String, default: "" },
  email: { type: String, default: "" },
  whatsapp: { type: String, default: "" },                      // used by floating WhatsApp button
  heroTitle: { type: String, default: "" },
  heroSubtitle: { type: String, default: "" },
  heroImage: { type: String, default: "" },
  siteTitle: { type: String, default: "" },
  metaDescription: { type: String, default: "" },
  keywords: { type: String, default: "" },
  footerText: { type: String, default: "" },
  privacyPolicy: { type: String, default: "" },                  // plain text
  termsAndConditions: { type: String, default: "" },             // plain text
  createdAt: ISODate,
  updatedAt: ISODate
}
```

**Access pattern:**
- Frontend fetches `GET /settings/public` on mount, stores in SiteSettingsContext.
- `whatsapp` field used by `WhatsAppButton` component to generate direct chat link.
- Admin edits `PUT /admin/settings` — replaces the entire document.
- Seeded with default values on first run.

---

## 3. API Design

### Base URL

```
Development: http://localhost:5000/api/v1
Production:  https://api.exporter.com/api/v1
```

### Authentication Strategy

- **Single JWT** — no refresh tokens. Token expiry: 7 days.
- Sent in `Authorization: Bearer <token>` header.
- On 401: frontend redirects to `/admin/login`.
- Login returns `{ user, token }` — the frontend stores the token in `localStorage` and AuthContext.

### Response Envelope

```json
// Success
{
  "success": true,
  "data": { ... },
  "message": "Products fetched successfully"
}

// Error
{
  "success": false,
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Validation failed",
    "details": [
      { "field": "email", "message": "Invalid email format" }
    ]
  }
}
```

### Endpoints

#### 3.1 Auth

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/auth/login` | No | Login with email & password |

**POST /auth/login**
```json
// Request
{ "email": "admin@exporter.com", "password": "securePass123" }

// Response 200
{
  "success": true,
  "data": {
    "admin": { "id": "...", "name": "Admin User", "email": "admin@exporter.com" },
    "token": "eyJhbGci..."
  },
  "message": "Login successful"
}
```

---

#### 3.2 Products

| Method | Endpoint | Auth | Query Rule | Description |
|--------|----------|------|------------|-------------|
| GET | `/products` | No | `{ isActive: true }` | List active products (public) |
| GET | `/products/:slug` | No | `{ slug, isActive: true }` | Get single active product by slug |
| GET | `/products/featured` | No | `{ isFeatured: true, isActive: true }` | Get featured products (homepage) |
| GET | `/admin/products` | Yes | `{}` (all) | List all products (admin) |
| GET | `/admin/products/:id` | Yes | `{}` (all) | Get single product by ID |
| POST | `/admin/products` | Yes | — | Create product |
| PUT | `/admin/products/:id` | Yes | — | Update product |
| DELETE | `/admin/products/:id` | Yes | — | Delete product |

**Public query rule:** All public product endpoints **must** filter by `{ isActive: true }`. Only active products are visible to site visitors. Admin endpoints return all products regardless of status.

**GET /products (public)**
```json
// Query params: ?category=Spices

// Response 200
{
  "success": true,
  "data": [
    {
      "_id": "...",
      "name": "Dehydrated Onion Flakes",
      "slug": "dehydrated-onion-flakes",
      "category": "Spices",
      "shortDescription": "Premium quality dehydrated onion flakes for food processing",
      "packaging": "25kg PP Bag",
      "applications": ["Food Industry", "Seasoning", "Ready Mix Products"],
      "images": ["/products/dehydrated-onion.jpg"],
      "specifications": {
        "Moisture": "Max 6%",
        "Color": "White to Cream"
      }
    }
  ]
}
```

**Notes:**
- No pagination — returns all matching active products.
- No search endpoint — category filtering only.
- The `isActive: true` filter is applied server-side for all public endpoints.

---

#### 3.3 Inquiries

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/inquiries` | No | Submit contact/quote form |
| GET | `/admin/inquiries` | Yes | List all inquiries |
| GET | `/admin/inquiries/:id` | Yes | Get inquiry detail |
| PATCH | `/admin/inquiries/:id/status` | Yes | Update status |
| PATCH | `/admin/inquiries/:id/notes` | Yes | Add internal notes |

**POST /inquiries**
```json
// Request
{
  "companyName": "SpiceWorld Imports",
  "contactName": "John Smith",
  "email": "john@spiceworld.com",
  "phone": "+1-555-0123",
  "country": "United States",
  "productName": "Dehydrated Garlic Granules",
  "subject": "Bulk order inquiry — 20 MT",
  "message": "We are interested in purchasing 20 metric tons of dehydrated garlic granules for our seasoning production line. Please provide pricing and lead time.",
  "quantity": 20000
}

// Response 201
{
  "success": true,
  "data": {
    "_id": "...",
    "status": "new",
    "createdAt": "2026-06-02T10:00:00Z"
  },
  "message": "Inquiry submitted successfully. We will get back to you within 24 hours."
}
```

---

#### 3.4 Settings

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| GET | `/settings/public` | No | Get public settings (site info, hero, WhatsApp number, etc.) |
| GET | `/admin/settings` | Yes | Get full settings document |
| PUT | `/admin/settings` | Yes | Update entire settings document |

**GET /settings/public**
```json
// Response 200
{
  "success": true,
  "data": {
    "companyName": "GlobalExports Co.",
    "address": "123 Trade Street, Rotterdam, Netherlands",
    "phone": "+31-10-555-0199",
    "email": "info@globalexports.com",
    "whatsapp": "+31105550199",
    "heroTitle": "Premium Agricultural Exports Worldwide",
    "heroSubtitle": "Supplying dehydrated vegetables, spices, seeds and herbs to global markets",
    "heroImage": "/hero-spices.jpg",
    "siteTitle": "GlobalExports Co. — Premium Agricultural Exports",
    "metaDescription": "GlobalExports Co. supplies premium dehydrated onions, garlic, spices, seeds and herbs to buyers worldwide.",
    "keywords": "dehydrated onion, dehydrated garlic, spice export, agricultural products, wholesale spices",
    "footerText": "© 2026 GlobalExports Co. All rights reserved."
  }
}
```

**Notes:**
- `whatsapp` is used by the frontend `WhatsAppButton` component to generate `https://wa.me/<number>` links.
- `GET /settings/public` excludes `privacyPolicy` and `termsAndConditions` (returned via separate endpoint below).

---

#### 3.5 Legal Content (Public)

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| GET | `/settings/legal` | No | Get privacy policy & terms (plain text) |

**GET /settings/legal**
```json
// Response 200
{
  "success": true,
  "data": {
    "privacyPolicy": "Your privacy is important to us...",
    "termsAndConditions": "By using this website..."
  }
}
```

---

### Axios Interceptor (Frontend)

```
Request Interceptor:
  └─ Attach Authorization: Bearer <token> if token exists

Response Interceptor:
  ├─ On 401 → redirect to /admin/login
  ├─ On 429 → show "Too many requests" toast
  └─ On 5xx → show "Server error" toast
```

---

## 4. Component Hierarchy

### Route Tree

```
<RouterProvider>
  ├── PublicLayout                          /* Header + Footer + WhatsApp button */
  │   ├── /                                -> HomePage
  │   ├── /about                           -> AboutPage
  │   ├── /products                        -> ProductsPage
  │   ├── /products/:slug                  -> ProductDetailPage
  │   ├── /contact                         -> ContactPage
  │   ├── /privacy-policy                  -> PrivacyPolicyPage
  │   ├── /terms                           -> TermsPage
  │   └── *                                -> NotFoundPage          (catch-all 404)
  │
  ├── AuthLayout
  │   └── /admin/login                     -> LoginPage
  │
  └── AdminLayout
      └── /admin                           /* ProtectedRoute wrapper */
          ├── /admin                       -> DashboardPage (redirect)
          ├── /admin/dashboard             -> DashboardPage
          ├── /admin/products              -> AdminProductsPage
          ├── /admin/products/new          -> AdminProductsPage (create mode)
          ├── /admin/products/:id          -> AdminProductsPage (edit mode)
          ├── /admin/inquiries             -> InquiriesPage
          └── /admin/settings              -> SettingsPage
```

### Page-by-Page Component Breakdown

#### PublicLayout (shared shell)
```
PublicLayout
├── Navbar
│   ├── Logo
│   ├── NavLinks
│   │   ├── Home
│   │   ├── About Us
│   │   ├── Products
│   │   └── Contact
│   └── MobileMenuToggle
├── <Outlet />                              ← page content
├── WhatsAppButton                          ← floating button, fixed bottom-right
│   └── Links to https://wa.me/<whatsapp from SiteSettings>
├── Footer
│   ├── CompanyInfo
│   ├── QuickLinks
│   ├── ContactInfo
│   ├── SocialLinks
│   └── CopyrightBar
└── ScrollToTop
```

#### HomePage
```
HomePage
├── HeroSection
│   ├── Background (heroImage from SiteSettings)
│   ├── Headline (heroTitle from SiteSettings)
│   ├── Subheadline (heroSubtitle from SiteSettings)
│   └── CTA Button → /products
├── FeaturedProducts (grid of ProductCard × 4–8)
│   └── ProductCard
│       ├── Image (first image from product.images)
│       ├── Name
│       ├── Category
│       └── "View Details" link
├── AboutPreview (short about snippet + link to /about)
└── CTASection (contact prompt + button → /contact)
```

#### AboutPage
```
AboutPage
├── PageHeader (title + breadcrumbs)
├── CompanyStory (plain text from SiteSettings or static content)
└── CTASection
```

#### ProductsPage
```
ProductsPage
├── PageHeader (title + breadcrumbs)
├── CategoryFilter (horizontal pills from distinct product categories)
├── ProductGrid (3-column responsive grid)
│   └── ProductCard × N
│       ├── Image (first image from product.images)
│       ├── Category Badge
│       ├── Name
│       ├── Short Description (2-line truncation)
│       └── "Request Quote" → /contact?product=<slug>
└── EmptyState (when no products match filter)
```

#### ProductDetailPage
```
ProductDetailPage
├── Breadcrumbs
├── ImageGallery
│   ├── MainImage (first image, large)
│   └── ThumbnailStrip (remaining images, click to swap)
├── ProductInfo
│   ├── Name
│   ├── Category
│   ├── Description (plain text)
│   ├── Packaging (from product.packaging)
│   ├── ApplicationsList (from product.applications)
│   └── SpecificationsTable (key-value pairs)
├── "Request Quote" Button → opens InquiryForm (inline or modal)
│   └── InquiryForm (pre-filled with product name)
└── RelatedProducts (same category, exclude current)
```

#### ContactPage
```
ContactPage
├── PageHeader (title + breadcrumbs)
├── ContactInfo (from SiteSettings)
│   ├── Address
│   ├── Phone
│   ├── Email
│   └── WhatsApp
├── InquiryForm
│   ├── Input: Company Name
│   ├── Input: Contact Name
│   ├── Input: Email
│   ├── Input: Phone
│   ├── Input: Country
│   ├── Select: Product of Interest (populated from API)
│   ├── Input: Quantity
│   ├── Input: Subject
│   ├── Textarea: Message
│   └── Button: Submit
└── SuccessModal (after form submission)
```

#### NotFoundPage (404)
```
NotFoundPage
├── 404 Heading ("Page Not Found")
├── Friendly Message ("The page you're looking for doesn't exist or has been moved.")
└── Back to Home Button → /
```

#### PrivacyPolicyPage / TermsPage
```
LegalPage (reusable for both /privacy-policy and /terms)
├── PageHeader (title + breadcrumbs)
└── Content (plain text from SiteSettings.privacyPolicy or termsAndConditions)
```

#### AdminDashboardPage
```
AdminDashboardPage
├── StatCard (Total Products — count query)
├── StatCard (New Inquiries This Week — count query)
├── StatCard (Total Inquiries — count query)
└── RecentInquiriesTable
    └── Latest 5 inquiries with quick links
```

#### AdminProductsPage
```
AdminProductsPage
├── Header (title + "Add Product" button)
├── [List Mode]
│   └── ProductTable
│       ├── Thumbnail (first image path)
│       ├── Name + Slug
│       ├── Category
│       ├── Status Badge (active/inactive)
│       └── Actions (edit, toggle active, delete)
└── [Form Mode (create/edit)]
    └── ProductForm
        ├── Input: Name
        ├── Input: Slug (auto-generated, editable)
        ├── Input: Category
        ├── Textarea: Short Description
        ├── Textarea: Description (plain text)
        ├── Input: Packaging (e.g. "25kg PP Bag")
        ├── DynamicList: Applications (add/remove — e.g. "Food Industry")
        ├── KeyValueEditor: Specifications
        ├── Input: Image Paths (comma-separated — "/products/img1.jpg, /products/img2.jpg")
        ├── Toggle: Active
        ├── Toggle: Featured
        ├── Input: Meta Title (SEO)
        ├── Textarea: Meta Description (SEO)
        └── Action Bar: [Save] [Cancel]
```

#### AdminInquiriesPage
```
AdminInquiriesPage
├── FilterBar (status filter: new / contacted / quoted / closed)
├── InquiryTable
│   └── InquiryRow
│       ├── Company Name
│       ├── Contact Name
│       ├── Country
│       ├── Product
│       ├── Status Badge (colored)
│       ├── Date
│       └── Actions (view, mark contacted/quoted/closed)
└── InquiryDetail (modal or right panel)
    ├── Company Info
    ├── Contact Info (includes Country)
    ├── Message
    ├── Product Reference
    ├── Status Controls (buttons: Mark Contacted → Mark Quoted → Close)
    ├── Internal Notes (textarea)
    └── Timestamps
```

#### AdminSettingsPage
```
AdminSettingsPage
└── SettingsForm (single form — all fields from the SiteSetting document)
    ├── Section: Company Info
    │   ├── Input: Company Name
    │   ├── Textarea: Address
    │   ├── Input: Phone
    │   ├── Input: Email
    │   └── Input: WhatsApp Number (used by floating WhatsApp button)
    ├── Section: Hero
    │   ├── Input: Hero Title
    │   ├── Textarea: Hero Subtitle
    │   └── Input: Hero Image Path
    ├── Section: SEO
    │   ├── Input: Site Title
    │   ├── Textarea: Meta Description
    │   └── Input: Keywords (comma-separated)
    ├── Section: Footer
    │   └── Input: Footer Text
    ├── Section: Legal
    │   ├── Textarea: Privacy Policy
    │   └── Textarea: Terms & Conditions
    └── Action Bar: [Save]
```

---

## 5. Development Roadmap

### Phase 1 — Foundation (Week 1)

| Task | Details | Deliverable |
|------|---------|-------------|
| Initialize monorepo | `npm init`, `npm workspaces`, root `.gitignore` | Workspace structure |
| Scaffold frontend | Vite + React (JS), Tailwind + React Router + Axios | Running Vite dev server |
| Scaffold backend | Express + Mongoose + dotenv + nodemon | Running Express on :5000 |
| MongoDB Atlas connection | Mongoose connection with error handling | Server logs "Connected to MongoDB" |
| CORS configuration | `cors` allowing frontend origin | Frontend ↔ Backend communication |

### Phase 2 — Data Models & Auth (Week 2)

| Task | Details | Deliverable |
|------|---------|-------------|
| Define all Mongoose schemas | Admin, Product (with packaging, applications), Inquiry (with country), SiteSetting | 4 models |
| Seed script | Creates admin + sample exporter products | `npm run seed` |
| Auth system (backend) | Login endpoint, JWT generation, auth middleware | Secure login API |
| Auth system (frontend) | Login page, AuthContext, localStorage token, ProtectedRoute | Admin can log in/out |
| Admin layout | Sidebar + TopBar responsive shell | Navigable admin UI |

### Phase 3 — Admin CRUD (Week 3)

| Task | Details | Deliverable |
|------|---------|-------------|
| Admin: Products (API) | CRUD endpoints with isActive filtering for public | Product management API |
| Admin: Products (UI) | List view + create/edit form (with packaging, applications fields) | Product management UI |
| Admin: Inquiries (API+UI) | List, detail view (with country), status update, notes | Inquiry management |
| Admin: Settings (API+UI) | Fetch + update single SiteSetting document | Settings management |
| Admin: Dashboard (UI) | StatCards + RecentInquiriesTable | Dashboard overview |

### Phase 4 — Public Website (Week 4)

| Task | Details | Deliverable |
|------|---------|-------------|
| PublicLayout + Navbar | Responsive navigation with category links | Navigation |
| WhatsAppButton | Floating button reading number from SiteSettings | WhatsApp integration |
| HomePage | HeroSection + FeaturedProducts + AboutPreview + CTA | Landing page |
| AboutPage | Company story from SiteSettings | About page |
| ProductsPage | Category filter pills + ProductGrid | Product listing |
| ProductDetailPage | Image gallery + info + packaging + applications + specs | Product detail |
| ContactPage | InquiryForm (with country field) + contact info | Contact page |
| Legal pages | Privacy Policy + Terms from SiteSettings (plain text) | Legal pages |
| NotFoundPage | 404 page with "Back to Home" button | 404 page |
| Footer | Links, contact info, social, copyright | Footer |

### Phase 5 — Email & Polish (Week 5)

| Task | Details | Deliverable |
|------|---------|-------------|
| Gmail API integration | OAuth2 setup, send email on new inquiry | Email notifications |
| Inquiry email template | HTML email for admin notification | Professional email |
| Toast notifications | Global toast system for success/error feedback | User feedback |
| Loading states | Spinner/skeleton for all async actions | UX polish |
| 404 page polish + error boundaries | Fallback for unknown routes + crashes | Error resilience |
| Responsive audit | Mobile, tablet, desktop testing | Responsive design |
| SEO meta tags | Dynamic meta tags per page | SEO readiness |

### Phase 6 — Launch Prep (Week 6)

| Task | Details | Deliverable |
|------|---------|-------------|
| Rate limiting | `express-rate-limit` on auth & inquiry endpoints | Abuse protection |
| Security middleware | Helmet, input sanitization | Hardened API |
| Error logging | Morgan + Winston logging to file | Debuggable production |
| Build optimization | Code splitting via React.lazy, Vite build | Fast loads |
| Production build | Vite build + Node production mode | Deployable artifact |
| Deployment docs | README with env vars and deployment steps | Operational docs |

---

## 6. Architecture Review Summary

### Non-Functional Requirements Verification

| Requirement | Status | Notes |
|---|---|---|
| JavaScript only (no TypeScript) | ✅ | All `.jsx`/`.js`, no `tsconfig`, no Zod |
| No Cloudinary | ✅ | Local static images in `public/products/` |
| No Upload API / Multer | ✅ | Images added manually; filenames typed in admin form |
| No Categories collection | ✅ | `category` is a string field on Product |
| No Product Search | ✅ | No search API, no text index, no search bar |
| No Pagination | ✅ | Returns all matching products |
| No Refresh Tokens | ✅ | Single JWT with 7-day expiry |
| Single JWT Authentication | ✅ | Login returns `{ admin, token }`, stored in localStorage |
| Gmail API only | ✅ | No SMTP; OAuth2 Gmail integration |
| Local static product images | ✅ | `frontend/public/products/` served by Vite |
| SiteSettings singleton pattern | ✅ | Single document — `GET /settings` / `PUT /admin/settings` |
| Plain text only (no rich text) | ✅ | All content is plain text |

---

### Architecture Metrics

| Metric | Count |
|---|---|
| **Total folders and files in structure** | **~105 files** across frontend and backend |
| **Database collections** | **4** — Admin, Product, Inquiry, SiteSetting |
| **Public routes** | **8** — Home, About, Products, Product Detail, Contact, Privacy Policy, Terms, 404 |
| **Admin routes** | **5** — Login, Dashboard, Products, Inquiries, Settings |
| **Total API endpoints** | **18** |
| └ Auth | 1 — `POST /auth/login` |
| └ Products (public) | 3 — `GET /products`, `GET /products/:slug`, `GET /products/featured` |
| └ Products (admin) | 5 — CRUD + list |
| └ Inquiries (public) | 1 — `POST /inquiries` |
| └ Inquiries (admin) | 4 — list, detail, update status, update notes |
| └ Settings (public) | 2 — `GET /settings/public`, `GET /settings/legal` |
| └ Settings (admin) | 2 — `GET /admin/settings`, `PUT /admin/settings` |

---

### Architecture Decisions Log

| Decision | Rationale |
|---|---|
| **JavaScript (no TypeScript)** | Reduces tooling complexity. Easier for infrequent maintenance. |
| **Monorepo with npm workspaces** | Single `npm install`, shared configs. |
| **Express over Next.js** | As specified. Full frontend/backend separation. |
| **Mongoose ODM** | Schema validation and query building for MongoDB. |
| **Single JWT (no refresh tokens)** | 7-day token lifetime for infrequent admin sessions. |
| **Category as string on Product** | Eliminates entire CRUD surface. Small, stable catalog. |
| **SiteSetting as single document** | Simpler than key-value store. Single `GET` / single `PUT`. |
| **Local static images** | No upload API, no cloud storage. Manual placement. |
| **Product.images as string array** | Flat path strings. First image used as primary. |
| **Product.packaging + applications** | Exporter-specific fields for B2B buyers. |
| **Inquiry.country** | Important field for export sales — buyer's location. |
| **Plain text (no rich text editor)** | Simpler to maintain and render. |
| **Inquiry statuses: new→contacted→quoted→closed** | Clean sales pipeline. |
| **Floating WhatsApp button** | Common in export/trade websites. Number from SiteSettings. |
| **404 page with `*` catch-all route** | Standard UX pattern — guides lost users back home. |
| **Public API `isActive: true` filter** | Ensures inactive/draft products never appear on public site. |
| **No pagination** | Small product catalog (< 50 products). |
| **No search API** | Client-side category filtering is sufficient. |
| **Gmail API (not SMTP)** | Reliable transactional email delivery with OAuth2. |
| **Inquiry → email notification** | Instant admin awareness. |

---

### Potential Future Enhancements

- **Multi-language support** (i18next)
- **Category as a separate collection** (if catalog grows beyond 50 products)
- **File upload API** (if image management becomes burdensome)
- **Blog / news section**
- **Order management** (evolving from inquiry-based to e-commerce)
