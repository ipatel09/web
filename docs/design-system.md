# Design System — Exporter Website

> **Last Updated:** June 2026  
> **Scope:** Public-facing pages (Home, About, Products, Contact, etc.)  
> **Framework:** Tailwind CSS v3.4+

---

## 1. Color Palette

### Brand Colors

```
Primary Green    green-700  #15803D    — Main CTAs, headings emphasis
                 green-600  #16A34A    — Hover state
                 green-800  #166534    — Hero backgrounds
                 green-900  #14532D    — Hero/CTA section backgrounds

Emerald          emerald-800 #065F46  — Gradient complements
                 emerald-900 #064E3B  — CTA section backgrounds
                 emerald-50  #ECFDF5  — Light card backgrounds

Teal             teal-900   #134E4A   — CTA gradient end
```

### Accent / CTA

```
Amber            amber-500  #F59E0B   — Primary CTA button
                 amber-400  #FBBF24   — CTA hover state
                 amber-700  #B45309   — Text on light backgrounds
                 amber-50   #FFFBEB   — Light card backgrounds
```

### Neutral

```
Background       white      #FFFFFF   — Section backgrounds
                 gray-50    #F9FAFB   — Alternating section backgrounds
                 gray-100   #F3F4F6   — Borders, light elements

Text             gray-900   #111827   — Headings
                 gray-700   #374151   — Navigation links
                 gray-600   #4B5563   — Body text
                 gray-500   #6B7280   — Secondary / muted text
                 gray-400   #9CA3AF   — Footer text

Borders          gray-100   #F3F4F6   — Default card borders
                 green-200  #BBF7D0   — Card hover border
                 green-100  #DCFCE7   — Green accent card borders
                 amber-100  #FEF3C7   — Amber accent card borders
                 white/10   —           Hero/CTA decorative borders
                 white/20   —           Secondary CTA outline
                 white/40   —           Secondary CTA hover outline
```

### Semantic / Utility

```
Green light      green-100  #DCFCE7   — Icon container background
                 green-400  #4ADE80   — Trust indicators, pulse dots
                 green-50   #F0FDF4   — Trust stat card gradient start

Blue light       blue-50    #EFF6FF   — Trust stat card (variety)
                 blue-700   #1D4ED8   — Trust stat card text

Purple light     purple-50  #FAF5FF   — Trust stat card (clients)
                 purple-700 #7E22CE   — Trust stat card text

Red light        red-100    #FEE2E2   — Spices icon container

Orange light     orange-50  #FFF7ED   — Trust stat card (countries)
                 orange-700 #C2410C   — Trust stat card text

White            white/60   —           Breadcrumbs on dark (light variant)
                 white/50   —           CTA response time text
                 white/70   —           Hero subtitle text
                 white/80   —           CTA description text
```

---

## 2. Typography Scale

### Headings

| Level | Classes | Usage |
|-------|---------|-------|
| **H1** | `text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-[1.1] tracking-tight` | Hero page title |
| **H1 (page)** | `text-4xl sm:text-5xl font-extrabold leading-tight tracking-tight` | Interior page titles (About, etc.) |
| **H2** | `text-3xl sm:text-4xl font-bold` | Section headings (light bg: `text-gray-900`, dark bg: `text-white`) |
| **H3** | `text-lg font-semibold` | Card titles, subsection headers |
| **H3 (large)** | `text-2xl font-bold` | Mission/Vision card titles |
| **Section label** | `text-xs font-medium tracking-wide uppercase` | Pill badges above section headings |

### Body

| Size | Classes | Usage |
|------|---------|-------|
| **Lead** | `text-lg sm:text-xl leading-relaxed` | Hero subtitle, page intro |
| **Body** | `text-lg text-gray-600 leading-relaxed` | Section body paragraphs |
| **Body (card)** | `text-gray-600 text-sm leading-relaxed` | Card descriptions |
| **Small** | `text-sm text-gray-500` | Category descriptions, secondary info |
| **XS** | `text-xs` | Quality pillar descriptions |
| **Caption** | `text-xs text-emerald-50/50` | Response time, meta info |

### Navigation & CTAs

| Size | Classes | Usage |
|------|---------|-------|
| **Nav link** | `text-sm font-medium` | Desktop nav items |
| **CTA button** | `text-base font-bold` | Primary/secondary CTAs (amber) |
| **CTA button (green)** | `text-base font-semibold` | Green filled buttons |
| **Badge** | `text-xs font-medium` | Category badges, status badges |
| **Breadcrumb** | `text-sm` | Breadcrumb trail |

### Links

| Variant | Classes | Usage |
|---------|---------|-------|
| **Default** | `text-gray-700 hover:text-green-700 transition-colors` | Nav links |
| **Footer** | `text-gray-400 hover:text-white transition-colors` | Footer links |
| **Card** | `text-sm font-medium text-green-600 group-hover:text-green-700 transition-colors` | Product card "View Details" |
| **Breadcrumb (light)** | `text-white/60 hover:text-white transition-colors` | On dark hero backgrounds |

---

## 3. Spacing System

### Section Layout

```
Section padding:   py-16 sm:py-20
Section gap:       gap-6 (between cards in a grid)
Inner section gap: space-y-6 (between cards in a column)
```

### Component Internal Spacing

```
Card padding (default):    p-6
Card padding (large):      p-8    (Mission/Vision cards)
Card padding (compact):    p-5    (Quality pillar cards)
Icon container:            w-12 h-12 / w-14 h-14
Icon to title gap:         mb-4
Title to description gap:  mt-2
```

### Text Spacing

```
H1 to subtitle:  mt-6
H2 to paragraph: mt-4
Paragraph to paragraph: mt-4
Section heading to grid: mt-12
Section heading to subtitle: mt-4
```

### Button Spacing

```
CTA group gap:       gap-4 (between buttons)
Button padding-x:    px-6 (small), px-8 (large)
Button padding-y:    py-3 (small), py-3.5 (large)
Button icon gap:     gap-2 (between icon and text)
```

### Container Padding

```
Mobile:  px-4
Tablet:  sm:px-6
Desktop: lg:px-8
```

---

## 4. Button Variants

### Base Layout

```
inline-flex items-center justify-center w-full sm:w-auto
rounded-lg transition-all duration-200 text-base
```

> **Note:** Buttons on public pages are rendered as styled `<Link>` or `<a>` elements — not the `<button>` primitive — to avoid invalid HTML nesting. The `<Button>` UI primitive exists for form submissions and admin panels.

### Public Page CTAs

#### Variant A — Amber Primary (Hero / Main CTA)

```jsx
<Link
  to="/contact"
  className="inline-flex items-center justify-center gap-2 w-full sm:w-auto
    bg-amber-500 hover:bg-amber-400 text-gray-900 font-bold
    px-8 py-3.5 rounded-lg transition-all duration-200
    shadow-lg hover:shadow-xl text-base"
>
  {label}
</Link>
```

**Usage:** Primary call-to-action on hero sections, CTA sections.

#### Variant B — White Outline (Dark Background)

```jsx
<Link
  to="/contact"
  className="inline-flex items-center justify-center gap-2 w-full sm:w-auto
    border-2 border-white/20 hover:border-white/40 text-white font-semibold
    px-8 py-3.5 rounded-lg transition-all duration-200 text-base"
>
  {label}
</Link>
```

**Usage:** Secondary CTAs on dark gradient sections (hero, CTA banner).

#### Variant C — Green Filled (Content Sections)

```jsx
<Link
  to="/about"
  className="inline-flex items-center justify-center gap-2 w-full sm:w-auto
    bg-green-700 hover:bg-green-600 text-white font-semibold
    px-6 py-3 rounded-lg transition-colors"
>
  {label}
  {/* optional: <svg className="w-4 h-4" ... /> arrow icon */}
</Link>
```

**Usage:** CTAs within white/light sections. Size: `px-6 py-3` (medium) or `px-8 py-3` (large).

#### Variant D — Gray Outline (Light Background)

```jsx
<Link
  to="/products"
  className="inline-flex items-center justify-center w-full sm:w-auto
    border-2 border-gray-200 hover:border-green-300 text-gray-700 font-semibold
    px-6 py-3 rounded-lg transition-colors"
>
  {label}
</Link>
```

**Usage:** Secondary CTAs on white/light backgrounds.

#### Variant E — WhatsApp Green

```jsx
<a
  href={`https://wa.me/${number}`}
  target="_blank"
  rel="noopener noreferrer"
  className="inline-flex items-center justify-center gap-2 w-full sm:w-auto
    bg-green-500 hover:bg-green-400 text-white font-bold
    px-8 py-3.5 rounded-lg transition-all duration-200
    shadow-lg hover:shadow-xl text-base"
>
  <svg className="w-5 h-5" ... /> {/* WhatsApp icon */}
  WhatsApp Us
</a>
```

**Usage:** WhatsApp call-to-action buttons.

### Admin Panel Buttons

Admin panels use the `<Button>` UI primitive (renders a `<button>` element):

```jsx
// Logout button (TopBar)
<Button onClick={logout} className="text-sm text-red-600 hover:text-red-800">
  Logout
</Button>
```

---

## 5. Card Variants

### Standard Card (Content Grids)

```jsx
<Card className="bg-white rounded-xl shadow-sm hover:shadow-md transition-all duration-300 p-6 border border-gray-100 hover:border-green-200">
  {/* Icon container */}
  <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center text-xl mb-4">
    {icon}
  </div>
  <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
  <p className="mt-2 text-gray-600 text-sm leading-relaxed">{description}</p>
</Card>
```

### Category Card (Clickable)

```jsx
<Link to="/products?category=slug">
  <Card className="group bg-white rounded-xl shadow-sm hover:shadow-lg transition-all duration-300 p-6 text-center border border-gray-100 hover:border-green-200 h-full">
    <span className="text-4xl block mb-3">{icon}</span>
    <h3 className="text-base font-semibold text-gray-900 group-hover:text-green-700 transition-colors">
      {name}
    </h3>
    <p className="mt-1 text-sm text-gray-500">{description}</p>
  </Card>
</Link>
```

### Gradient Card (Accent)

**Green accent:**
```jsx
<Card className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-6 border border-green-100">
  <h3 className="text-lg font-semibold text-green-800">Title</h3>
  <p className="mt-2 text-gray-700 leading-relaxed">Content...</p>
</Card>
```

**Amber accent:**
```jsx
<Card className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-xl p-6 border border-amber-100">
  <h3 className="text-lg font-semibold text-amber-800">Title</h3>
  <p className="mt-2 text-gray-700 leading-relaxed">Content...</p>
</Card>
```

### Mission/Vision Card

```jsx
<Card className="bg-white rounded-xl shadow-sm hover:shadow-md transition-all duration-300 p-8 border border-gray-100 hover:border-green-200">
  <div className="w-14 h-14 bg-green-100 rounded-xl flex items-center justify-center mb-5">
    <svg className="w-7 h-7 text-green-700" ... />
  </div>
  <h3 className="text-2xl font-bold text-gray-900">Our Mission</h3>
  <p className="mt-3 text-gray-600 leading-relaxed">Content...</p>
</Card>
```

### Quality Pillar Card (Compact)

```jsx
<Card className="bg-gradient-to-br from-gray-50 to-white rounded-xl p-5 border border-gray-100 hover:border-green-200 transition-colors">
  <div className="flex items-start gap-3">
    <span className="text-2xl flex-shrink-0">{emoji}</span>
    <div>
      <h3 className="font-semibold text-gray-900 text-sm">{title}</h3>
      <p className="mt-1 text-gray-600 text-xs leading-relaxed">{description}</p>
    </div>
  </div>
</Card>
```

### Stat Card (Admin Dashboard)

```jsx
<Card className="bg-white rounded-lg shadow p-6">
  <h3 className="text-sm font-medium text-gray-500">{title}</h3>
  <p className="mt-2 text-3xl font-bold text-gray-900">{value}</p>
</Card>
```

### Trust Stat Card (HomePage About Preview)

```jsx
<div className="rounded-2xl bg-gradient-to-br from-green-50 to-emerald-50 border border-green-100 p-6 text-center">
  <div className="text-3xl font-bold text-green-700">{value}</div>
  <div className="text-sm text-gray-600 mt-1">{label}</div>
</div>
```

### Product Card

```jsx
<Link
  to={`/products/${slug}`}
  className="group block bg-white rounded-xl border border-gray-100 overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
>
  {/* Image area */}
  <div className="relative h-52 bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center overflow-hidden">
    <span className="text-6xl group-hover:scale-110 transition-transform duration-500">{emoji}</span>
    <span className="absolute top-3 left-3 inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium {badgeColor}">
      {category}
    </span>
  </div>
  {/* Content */}
  <div className="p-5">
    <h3 className="font-semibold text-gray-900 group-hover:text-green-700 transition-colors line-clamp-1">{name}</h3>
    {shortDescription && (
      <p className="mt-1.5 text-sm text-gray-500 line-clamp-2 leading-relaxed">{shortDescription}</p>
    )}
    <div className="mt-4 flex items-center text-sm font-medium text-green-600 group-hover:text-green-700 transition-colors">
      View Details
      <svg className="w-4 h-4 ml-1 transition-transform group-hover:translate-x-1" ... />
    </div>
  </div>
</Link>
```

---

## 6. Badge Variants

### UI Primitive (`<Badge>`)

The `<Badge>` component is used in admin panels. It supports these variants:

| Variant | Classes | Usage |
|---------|---------|-------|
| `default` | `bg-gray-100 text-gray-800` | Default / neutral status |
| `success` | `bg-green-100 text-green-800` | Closed / completed |
| `warning` | `bg-yellow-100 text-yellow-800` | New / pending |
| `danger` | `bg-red-100 text-red-800` | Urgent |
| `info` | `bg-blue-100 text-blue-800` | Contacted / in progress |

```jsx
<span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium {variantClasses}">
  {children}
</span>
```

### Product Category Badge (Inline)

Product cards use custom color-coded badges per category:

| Category | Classes |
|----------|---------|
| Dehydrated Onion | `bg-amber-100 text-amber-800` |
| Dehydrated Garlic | `bg-orange-100 text-orange-800` |
| Spices | `bg-red-100 text-red-800` |
| Seeds | `bg-green-100 text-green-800` |
| Herbs | `bg-emerald-100 text-emerald-800` |
| Fallback | `bg-gray-100 text-gray-800` |

```jsx
<span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium {categoryColor}">
  {category}
</span>
```

### Section Pill Badge

```jsx
<span className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-full px-4 py-1.5 text-xs font-medium text-emerald-100 tracking-wide uppercase">
  <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
  Trusted Exporter Since 2010
</span>
```

---

## 7. Container Widths

| Width | Tailwind Class | Usage |
|-------|---------------|-------|
| **Page max** | `max-w-7xl` | Main content wrapper for all sections |
| **CTA narrow** | `max-w-3xl` | CTA section content (centered) |
| **Subtitle** | `max-w-2xl` | Section subtitle / descriptions |
| **Hero subtitle** | `max-w-xl` | Hero section subtitle |
| **Hero text** | `max-w-xl` | Hero text column (with image) |
| **Page intro** | `max-w-2xl` | Page-level intros (About hero) |

---

## 8. Responsive Breakpoints

```
sm: 640px   — Adjust spacing, switch to 2-column grids
md: 768px   — Tablet layout changes (e.g., footer 4-column, mission 2-column)
lg: 1024px  — Desktop: side-by-side layouts, reveal image grids
```

### Grid Column Patterns

| Grid | Mobile | sm (640px) | md (768px) | lg (1024px) |
|------|--------|------------|------------|-------------|
| Categories | `grid-cols-1` | `sm:grid-cols-2` | — | `lg:grid-cols-5` |
| Standard cards | `grid-cols-1` | `sm:grid-cols-2` | — | `lg:grid-cols-4` |
| Products | `grid-cols-1` | `sm:grid-cols-2` | — | `lg:grid-cols-3` |
| Split layout | Vertical stack | — | — | `lg:flex lg:w-1/2` |

### Section Padding

```
py-16          — Default section padding
sm:py-20       — Tablet+ section padding
```

### Hero Padding

```
py-20          — Mobile hero
sm:py-28       — Tablet hero
lg:py-32       — Desktop hero

py-16          — Interior page hero
sm:py-24       — Tablet interior hero
```

---

## 9. Reusable Section Patterns

### Section Wrapper (Light Background)

```jsx
<section className="py-16 sm:py-20 bg-white">
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <div className="text-center mb-12">
      <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">Section Title</h2>
      <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
        Section subtitle/description
      </p>
    </div>
    {/* Content grid */}
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      {/* Cards */}
    </div>
  </div>
</section>
```

### Section Wrapper (Alt Background)

Same as above but with `bg-gray-50` instead of `bg-white`.

### Split Layout (Image + Text)

```jsx
<div className="lg:flex lg:items-center lg:gap-16">
  <div className="lg:w-1/2">{/* Image / visual */}</div>
  <div className="lg:w-1/2 mt-10 lg:mt-0">{/* Text content */}</div>
</div>
```

### CTA Section (Dark Gradient)

```jsx
<section className="relative bg-gradient-to-r from-green-900 via-emerald-800 to-teal-900 py-16 sm:py-20 overflow-hidden">
  {/* Dot pattern overlay */}
  <div className="absolute inset-0 opacity-[0.04]" style={{ backgroundImage: 'radial-gradient(circle at 25px 25px, white 1px, transparent 0)', backgroundSize: '50px 50px' }} />
  {/* Gradient orbs */}
  <div className="absolute inset-0 opacity-10">
    <div className="absolute top-10 left-10 w-64 h-64 bg-amber-400 rounded-full blur-3xl" />
    <div className="absolute bottom-10 right-10 w-64 h-64 bg-emerald-300 rounded-full blur-3xl" />
  </div>

  <div className="relative max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
    {/* Optional pill badge */}
    <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-full px-4 py-1.5 mb-6">
      <span className="text-xs font-medium text-emerald-100 tracking-wide uppercase">Label</span>
    </div>
    <h2 className="text-3xl sm:text-4xl font-bold text-white">Headline</h2>
    <p className="mt-4 text-lg text-emerald-50/80 leading-relaxed">Description</p>
    <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
      {/* CTA buttons */}
    </div>
  </div>
</section>
```

### Hero Section (Dark Gradient + Image Showcase)

See `HeroSection.jsx` — a reusable component accepting `title`, `subtitle`, `primaryCta`, `secondaryCta`, and `showImages` props.

**Layout:** Text left (`lg:w-1/2`) + 3-image grid right (hidden on mobile, shown on `lg:`). Includes trust badge, trust bar, and decorative gradient orbs with texture overlay.

---

## 10. Icon Usage

### Icon Containers

| Size | Classes | Usage |
|------|---------|-------|
| Small | `w-12 h-12 rounded-lg` | Standard card icons |
| Medium | `w-14 h-14 rounded-xl` | Mission/Vision card icons |
| Inline | `w-4 h-4`, `w-5 h-5`, `w-6 h-6` | Button icons, nav icons |

### Icon Backgrounds

```
Standard:  bg-green-100 / text (inherits from parent)
Emerald:   bg-emerald-100 text-emerald-700  — Infrastructure cards
Amber:     bg-amber-100 text-amber-700      — Vision card, stat cards
```

### Icon Types

- **SVG inline** (from Heroicons / custom) — used for buttons, feature icons, nav actions
- **Emoji** — used for product category images, value proposition icons
- **Custom SVGs** — used for infrastructure cards (factory, image, package, globe)

---

## 11. Animation & Transitions

| Use Case | Tailwind Classes |
|----------|------------------|
| Card hover | `transition-all duration-300 hover:-translate-y-1 hover:shadow-lg` |
| Card border hover | `hover:border-green-200 transition-colors` |
| Link color hover | `transition-colors` |
| Icon scale on hover | `group-hover:scale-110 transition-transform duration-500` |
| Arrow slide on hover | `group-hover:translate-x-1 transition-transform` |
| Pulse indicator | `animate-pulse` (green dot in section badge) |
| Text color on hover | `group-hover:text-green-700 transition-colors` |
| Shadow on hover | `hover:shadow-md` or `hover:shadow-lg` |

---

## 12. Breadcrumb Variants

The `<Breadcrumbs>` component supports two variants:

| Variant | Classes | Usage |
|---------|---------|-------|
| `default` | `text-gray-500`, link hover `hover:text-blue-600` | Light/white backgrounds |
| `light` | `text-white/60`, link hover `hover:text-white` | Dark gradient backgrounds |

```jsx
<Breadcrumbs
  items={[
    { label: 'Home', href: '/' },
    { label: 'Current Page' },
  ]}
  variant="light"   // or "default"
/>
```
