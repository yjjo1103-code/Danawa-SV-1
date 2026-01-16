# Design Guidelines: 급상승 모델 레이더 (Rising Models Dashboard)

## Design Approach
**Selected Approach:** Design System-Based (Material Design 3)
**Rationale:** Data-intensive dashboard requiring clear information hierarchy, proven data visualization patterns, and consistent interaction models. Material Design 3 provides robust components for data-dense interfaces while maintaining visual clarity.

## Core Design Elements

### Typography
- **Primary Font:** Noto Sans KR (via Google Fonts CDN) - excellent Korean character support
- **Headings:** 
  - H1: text-4xl font-bold (Dashboard title)
  - H2: text-2xl font-semibold (Section headers)
  - H3: text-xl font-medium (Card titles, model names)
- **Body:** text-base font-normal
- **Data/Numbers:** text-lg font-semibold (sales figures, percentages)
- **Labels:** text-sm font-medium (filter labels, metadata)

### Layout System
**Spacing Units:** Tailwind primitives of 2, 4, 6, and 8 (p-4, gap-6, mb-8)
- Card padding: p-6
- Section spacing: mb-8
- Grid gaps: gap-4 (mobile), gap-6 (desktop)
- Container max-width: max-w-7xl mx-auto px-4

**Grid Structure:**
- Mobile: Single column (grid-cols-1)
- Tablet: 2 columns (md:grid-cols-2)
- Desktop: 3 columns for cards (lg:grid-cols-3)

### Component Library

**Navigation Bar:**
- Fixed top position with backdrop blur
- Logo/title on left, month selector and domestic/import toggle on right
- Height: h-16, shadow-sm

**Filter Panel:**
- Sticky positioning below nav (top-16)
- Horizontal layout on desktop, collapsible on mobile
- Contains: minimum sales slider, new model toggle, sort dropdown
- Background with subtle elevation

**Data Cards (Top 20 Rising Models):**
- Elevated surface (shadow-md, rounded-lg)
- Structure per card:
  - Rank badge (top-left corner, circular, bold)
  - Model name (text-xl font-bold)
  - Current sales (large number with "대" suffix)
  - Change indicators grid (2 columns):
    - MoM absolute: "+N대" with up arrow
    - MoM percentage: "+N%" 
    - Rank change: "↑N" or "↓N"
  - "다나와 원문 보기" link button (outline style, bottom)
- Hover: subtle shadow increase (hover:shadow-lg)

**Empty States:**
- When no data matches filters
- Icon + message + suggestion to adjust filters

**Loading States:**
- Skeleton cards with shimmer animation
- Preserve layout structure during data fetch

### Data Visualization
**Change Indicators:**
- Positive changes: Green accent with ↑ icon
- Negative changes: Red accent with ↓ icon  
- Neutral: Gray
- Font weight: font-semibold for all metrics

**Badge System:**
- Rank: Circular badge, numbered 1-20
- "NEW" badge for prev_sales = 0 models
- Size: w-10 h-10 for rank badges

### Responsive Behavior
- **Mobile (< 768px):** Stack filters vertically, single column cards, compact metrics
- **Tablet (768px - 1024px):** 2-column grid, horizontal filter bar
- **Desktop (> 1024px):** 3-column grid, full filter panel

### Animations
**Minimal approach:**
- Card hover transitions (200ms ease)
- Skeleton pulse for loading states
- Smooth scroll to top button (fade in/out)
- No scroll-triggered animations or parallax

### Accessibility
- ARIA labels for all interactive elements
- Keyboard navigation for filters and cards
- Sufficient contrast ratios (WCAG AA)
- Focus visible states on all controls
- Screen reader announcements for data updates

## Images
**No hero image.** This is a data-first dashboard. Header contains branding and controls only. All visual weight goes to data cards and metrics.

---

**Design Philosophy:** Prioritize data legibility and scanning efficiency. Users need to quickly identify rising models and compare metrics. Every visual element serves the data, not decorative purposes. Think Korean stock trading apps meets Material Design clarity.