# 급상승 모델 레이더 (Rising Models Dashboard)

## Overview

A Korean automotive sales analytics dashboard that displays "rising models" from Danawa's car sales data. The application tracks and visualizes month-over-month sales changes, rank movements, and growth percentages for both domestic and imported vehicle models. Users can filter by time period, nation type, minimum sales threshold, and exclude new models to identify trending vehicles in the Korean automotive market.

## Recent Changes (January 2026)

- Implemented complete MVP with schema, frontend, and backend
- Created dashboard with header, sticky filter panel, and model card grid
- Added dark/light mode toggle with theme persistence
- Filter options: month selector, nation toggle (domestic/export), min sales slider, exclude new toggle
- Model cards display rank, brand, model name, sales, MoM changes, rank changes, and Danawa link
- In-memory sample data generation for Korean car brands (현대, 기아, 제네시스) and import brands (BMW, 벤츠, 아우디, 테슬라, 폭스바겐)
- Added Netlify deployment support with serverless functions

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Routing**: Wouter (lightweight router)
- **State Management**: TanStack React Query for server state
- **Styling**: Tailwind CSS with shadcn/ui component library
- **Theme**: Light/dark mode support with CSS variables
- **Typography**: Noto Sans KR for Korean character support

The frontend follows a component-based architecture with:
- Reusable UI components in `client/src/components/ui/` (shadcn/ui primitives)
- Feature components in `client/src/components/` (ModelCard, FilterPanel, etc.)
- Page components in `client/src/pages/`
- Custom hooks in `client/src/hooks/`

### Backend Architecture
- **Framework**: Express.js with TypeScript
- **Build Tool**: Vite for frontend, esbuild for server bundling
- **API Design**: RESTful endpoints under `/api/` prefix
- **Development**: Hot module replacement via Vite middleware

Key API endpoints:
- `GET /api/radar` - Returns rising model data with optional month and nation filters
- `GET /api/months` - Returns available months for selection

### Data Storage
- **ORM**: Drizzle ORM configured for PostgreSQL
- **Schema**: Defined in `shared/schema.ts` using Zod for validation
- **Current State**: Uses in-memory sample data generation (storage.ts) - ready for database integration

The schema includes:
- `RadarModel`: Vehicle model with sales metrics, rank changes, and scoring
- `Nation`: Enum for "domestic" or "export" markets
- Scoring algorithm combining MoM absolute change, percentage change, and rank change

### Shared Code
The `shared/` directory contains schema definitions and types used by both frontend and backend, ensuring type safety across the full stack.

## External Dependencies

### Database
- **PostgreSQL**: Configured via `DATABASE_URL` environment variable
- **Drizzle Kit**: Database migration tool (`npm run db:push`)
- **connect-pg-simple**: Session storage for PostgreSQL

### UI Components
- **Radix UI**: Headless component primitives (dialog, select, slider, switch, etc.)
- **shadcn/ui**: Pre-styled component library built on Radix
- **Lucide React**: Icon library
- **Embla Carousel**: Carousel component
- **Recharts**: Charting library (available but not currently used)

### Data Source
- **Danawa Auto**: External data source for Korean vehicle sales statistics
  - Domestic models: `https://auto.danawa.com/auto/?Month=YYYY-MM-00&Nation=domestic&Tab=Model&Work=record`
  - Import models: `https://auto.danawa.com/auto/?Month=YYYY-MM-00&Nation=export&Tab=Model&Work=record`
  - Note: Data scraping/integration not yet implemented - currently using generated sample data

### Fonts
- **Google Fonts CDN**: Noto Sans KR, DM Sans, Fira Code, Geist Mono