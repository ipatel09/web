# Project Architecture — Diagrams (Final)

> Mermaid diagrams for visual reference. Render in any Mermaid-compatible viewer (VS Code, GitHub, Mermaid Live Editor).

---

## 1. System Architecture Overview

```mermaid
graph TB
    subgraph Client["🌐 Client Browser"]
        REACT["React SPA (Vite + Tailwind)"]
        REACT -->|"Axios HTTP"| API
    end

    subgraph Server["🖥️ Node.js Server"]
        EXP["Express.js App"]
        EXP --> AUTH["Auth Middleware<br/>(JWT)"]
        EXP --> VAL["Validation"]
        EXP --> RATE["Rate Limiter"]
        EXP --> ERR["Error Handler"]
        
        subgraph Routes["Route Layer"]
            R1["/api/v1/auth (1)"]
            R2["/api/v1/products (8)"]
            R3["/api/v1/inquiries (5)"]
            R4["/api/v1/settings (4)"]
        end

        subgraph Services["Service Layer"]
            S1["Auth Service"]
            S2["Product Service"]
            S3["Inquiry Service"]
            S4["Email Service"]
            S5["Settings Service"]
        end
    end

    subgraph DB["📦 Data Layer"]
        MONGO[(MongoDB Atlas<br/>4 collections<br/>Admin, Product, Inquiry, SiteSetting)]
    end

    subgraph External["🌍 External"]
        GMAIL["Gmail API"]
    end

    REACT -->|"Static Assets"| STATIC["/public/products/*"]
    REACT -->|"WhatsApp link"| WA["WhatsApp Chat<br/>wa.me/<number>"]
    
    Routes --> Services
    Services --> MONGO
    S3 -->|"New inquiry"| GMAIL
    GMAIL -->|"Email"| ADMIN_EMAIL["Admin Inbox"]
    
    classDef frontend fill:#e1f5fe,stroke:#0288d1
    classDef backend fill:#fff3e0,stroke:#f57c00
    classDef data fill:#e8f5e9,stroke:#388e3c
    classDef external fill:#fce4ec,stroke:#c62828
    
    class REACT,STATIC,WA frontend
    class EXP,AUTH,VAL,RATE,ERR,Routes,Services backend
    class MONGO data
    class GMAIL external
```

---

## 2. Request Flow (Public vs Admin)

```mermaid
sequenceDiagram
    participant User as 👤 Visitor
    participant Browser as 🌐 React App
    participant API as 🖥️ Express API
    participant Auth as 🔐 JWT Middleware
    participant DB as 📦 MongoDB
    participant Email as 📧 Gmail API

    rect rgb(232, 245, 233)
        Note over User,DB: 🔓 PUBLIC — View Products (isActive: true)
        User->>Browser: Visit /products?category=Spices
        Browser->>API: GET /api/v1/products?category=Spices
        API->>DB: Product.find({ isActive: true, category: "Spices" })
        DB-->>API: Matching active products
        API-->>Browser: JSON array (active only)
        Browser-->>User: Rendered product cards
        Note over API: Public APIs ALWAYS filter isActive: true
    end

    rect rgb(255, 243, 224)
        Note over User,Email: 🔓 PUBLIC — Submit Inquiry
        User->>Browser: Fill inquiry form (includes country)
        Browser->>API: POST /api/v1/inquiries
        API->>DB: Inquiry.create({..., country: "United States"})
        DB-->>API: New inquiry (status: "new")
        API->>Email: Notify admin via Gmail API
        Email-->>API: Sent
        API-->>Browser: 201 + success message
        Browser-->>User: "Thank you, we'll be in touch"
    end

    rect rgb(252, 228, 236)
        Note over User,DB: 🔐 ADMIN — Manage Products (all products)
        User->>Browser: Login
        Browser->>API: POST /api/v1/auth/login
        API->>DB: Admin.findOne({ email })
        DB-->>API: Admin document
        API-->>Browser: { token, admin }
        Note over Browser: Store token in localStorage + AuthContext

        User->>Browser: Open Admin Products
        Browser->>API: GET /api/v1/admin/products
        API->>Auth: Verify JWT
        Auth-->>API: ✅ Authenticated
        API->>DB: Product.find({})
        DB-->>API: All products (active + inactive)
        API-->>Browser: JSON array
        Browser-->>User: Admin products table
        Note over API: Admin APIs return ALL products, no isActive filter
    end

    rect rgb(232, 234, 246)
        Note over User,Browser: 🔐 ADMIN — Update Inquiry Status
        User->>Browser: Mark inquiry as "contacted"
        Browser->>API: PATCH /api/v1/admin/inquiries/:id/status
        API->>Auth: Verify JWT
        Auth-->>API: ✅ Authenticated
        API->>DB: Inquiry.findByIdAndUpdate(id, { status: "contacted" })
        DB-->>API: Updated inquiry
        API-->>Browser: Updated document
        Browser-->>User: Status badge updated
    end

    rect rgb(240, 248, 255)
        Note over User,Browser: 👤 PUBLIC — WhatsApp Chat
        User->>Browser: Click floating WhatsApp button
        Browser->>Browser: Construct wa.me/<number> from SiteSettings
        Browser-->>User: Open WhatsApp chat in new tab
    end
```

---

## 3. Component Hierarchy

```mermaid
graph TD
    APP["App.jsx"] --> AP["AuthProvider"]
    APP --> SSP["SiteSettingsProvider"]
    APP --> RP["RouterProvider"]

    RP --> PL["PublicLayout"]
    RP --> AL["AuthLayout"]
    RP --> ADL["AdminLayout"]

    PL --> NAV["Navbar"]
    PL --> WA["WhatsAppButton"]
    PL --> OUT["<Outlet />"]
    PL --> FOOT["Footer"]

    OUT --> HOME["/ → HomePage"]
    OUT --> ABT["/about → AboutPage"]
    OUT --> PROD["/products → ProductsPage"]
    OUT --> PDET["/products/:slug → ProductDetailPage"]
    OUT --> CONT["/contact → ContactPage"]
    OUT --> PP["/privacy-policy → PrivacyPolicyPage"]
    OUT --> TOS["/terms → TermsPage"]
    OUT --> NF["* → NotFoundPage<br/>(catch-all 404)"]

    AL --> LOGIN["/admin/login → LoginPage"]

    ADL --> SIDEBAR["Sidebar"]
    ADL --> TBAR["TopBar"]
    ADL --> AOUT["<Outlet />"]

    AOUT --> DASH["/admin/dashboard → DashboardPage"]
    AOUT --> APROD["/admin/products → AdminProductsPage"]
    AOUT --> INQ["/admin/inquiries → InquiriesPage"]
    AOUT --> SETT["/admin/settings → SettingsPage"]

    HOME --> HERO["HeroSection"]
    HOME --> FP["FeaturedProducts<br/>(isFeatured & isActive)"]

    PROD --> FILTER["CategoryFilter (pills)"]
    PROD --> GRID["ProductGrid<br/>(isActive only)"]

    PDET --> GALLERY["ImageGallery"]
    PDET --> INFO["ProductInfo<br/>(+ packaging, applications)"]
    PDET --> SPEC["SpecificationsTable"]
    PDET --> IFORM["InquiryForm"]

    APROD --> PLIST["[List] ProductTable"]
    APROD --> PFORM["[Form] ProductForm<br/>(+ packaging, applications)"]

    INQ --> ITABLE["InquiryTable<br/>(+ country column)"]
    INQ --> IDETAIL["InquiryDetail (modal)<br/>(+ country field)"]

    SETT --> SFORM["SettingsForm (single doc)"]

    classDef layout fill:#e3f2fd,stroke:#1565c0
    classDef page fill:#f3e5f5,stroke:#7b1fa2
    classDef component fill:#fff8e1,stroke:#f57f17
    
    class PL,AL,ADL layout
    class HOME,ABT,PROD,PDET,CONT,PP,TOS,NF,LOGIN,DASH,APROD,INQ,SETT page
    class NAV,FOOT,WA,HERO,FP,FILTER,GRID,GALLERY,INFO,SPEC,IFORM,SIDEBAR,TBAR,PLIST,PFORM,ITABLE,IDETAIL,SFORM component
```

---

## 4. Database ERD

```mermaid
erDiagram
    Admin {
        ObjectId _id PK
        string email "unique, required"
        string passwordHash "bcrypt hash"
        string name "required"
        date createdAt
        date updatedAt
    }

    Product {
        ObjectId _id PK
        string name "required"
        string slug "unique, required"
        string category "e.g. Spices, Seeds, Herbs"
        string shortDescription
        string description "plain text"
        string packaging "e.g. 25kg PP Bag"
        string[] applications "e.g. Food Industry, Seasoning"
        map specifications "key-value pairs"
        string[] images "path strings e.g. /products/dehydrated-onion.jpg"
        boolean isActive "default true. Public APIs filter by this"
        boolean isFeatured "default false"
        string metaTitle
        string metaDescription
        date createdAt
        date updatedAt
    }

    Inquiry {
        ObjectId _id PK
        string companyName "required"
        string contactName "required"
        string email "required"
        string phone
        string country "e.g. United States"
        string productName
        string subject "required"
        string message "required"
        number quantity
        string status "enum: new, contacted, quoted, closed"
        string notes "admin only"
        date createdAt
        date updatedAt
    }

    SiteSetting {
        ObjectId _id PK
        string companyName
        string address
        string phone
        string email
        string whatsapp "used by floating WhatsApp button"
        string heroTitle
        string heroSubtitle
        string heroImage
        string siteTitle
        string metaDescription
        string keywords
        string footerText
        string privacyPolicy "plain text"
        string termsAndConditions "plain text"
        date createdAt
        date updatedAt
    }
```

---

## 5. Auth State Flow

```mermaid
stateDiagram-v2
    [*] --> Unauthenticated

    Unauthenticated --> LoggingIn: Submit credentials
    LoggingIn --> Authenticated: Login success → store token in localStorage
    LoggingIn --> Unauthenticated: Login failed (error toast)

    Authenticated --> Unauthenticated: Logout (clear token)
    Authenticated --> Unauthenticated: 401 from API → redirect to /admin/login
```

---

## 6. Development Timeline

```mermaid
gantt
    title Development Roadmap (6 weeks)
    dateFormat  YYYY-MM-DD
    axisFormat  %b %d

    section Phase 1 — Foundation
    Init monorepo                    :p1a, 2026-06-08, 2d
    Frontend (Vite + React + Tailwind) :p1b, after p1a, 2d
    Backend (Express + Mongoose)     :p1c, after p1a, 2d
    MongoDB + env + CORS             :p1d, after p1b, 1d

    section Phase 2 — Data & Auth
    Mongoose schemas (4 models)      :p2a, after p1d, 2d
    Auth backend (JWT + login)       :p2b, after p2a, 2d
    Auth frontend (login + context)  :p2c, after p2b, 1d
    Admin layout (sidebar + topbar)  :p2d, after p2c, 1d

    section Phase 3 — Admin CRUD
    Products CRUD (API + UI)         :p3a, after p2d, 3d
    Inquiries management             :p3b, after p3a, 2d
    Settings management (single doc) :p3c, after p3b, 1d
    Dashboard page                   :p3d, after p3c, 1d

    section Phase 4 — Public Site
    Navigation + Layout              :p4a, after p3d, 1d
    WhatsAppButton + HomePage        :p4b, after p4a, 2d
    ProductsPage (grid + filter)     :p4c, after p4b, 2d
    ProductDetailPage                :p4d, after p4c, 2d
    ContactPage + legal pages        :p4e, after p4d, 1d
    NotFoundPage + Footer            :p4f, after p4e, 1d

    section Phase 5 — Email & Polish
    Gmail API integration            :p5a, after p4f, 2d
    Toasts + loading states          :p5b, after p5a, 2d
    404 polish + responsive audit    :p5c, after p5b, 1d
    SEO meta tags                    :p5d, after p5c, 1d

    section Phase 6 — Launch Prep
    Security (Helmet + rate limit)   :p6a, after p5d, 1d
    Error logging + build opt        :p6b, after p6a, 2d
    Production build + deploy docs   :p6c, after p6b, 2d
```

---

## 7. Route Map (Sitemap)

```mermaid
mindmap
  root((Exporter Website))
    Public (8 routes)
      Home[/]
        Hero Section
        Featured Products (isFeatured + isActive)
        About Preview
        CTA Section
      About Us[/about]
        Company Story
      Products[/products]
        Category Filter (pills)
        Product Grid (isActive only)
        Empty State
      Product Detail[/products/:slug]
        Image Gallery
        Packaging
        Applications
        Specifications
        Description
        Inquiry CTA
      Contact[/contact]
        Contact Info
        Inquiry Form (+ country field)
      Privacy Policy[/privacy-policy]
      Terms[/terms]
      404 Not Found[*]
        404 Heading
        Friendly Message
        Back to Home Button
    Admin (5 routes, protected)
      Login[/admin/login]
      Dashboard[/admin/dashboard]
        Stats Cards
        Recent Inquiries
      Products[/admin/products]
        Table List (all products)
        Create / Edit Form (+ packaging, applications)
      Inquiries[/admin/inquiries]
        Status Filter (new / contacted / quoted / closed)
        Detail Modal (+ country field)
      Settings[/admin/settings]
        Company Info (+ WhatsApp number)
        Hero
        SEO
        Footer
        Legal
    Global
      Floating WhatsApp Button (all public pages)
        Number from SiteSettings.whatsapp
        Opens wa.me/<number>
```
