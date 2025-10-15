# Overview

This project is a financial analysis platform integrated with Pluggy.ai, designed to collect and analyze banking data from Brazilian financial institutions. Its main purpose is to provide users with a comprehensive overview of their finances through various features.

**Key Capabilities:**
- Connect to banks via Pluggy.ai's QR Code.
- Display transactions and balances on an interactive dashboard.
- Analyze credit card invoices.
- Upload and process financial documents and receipts.
- Generate 12-month financial projections.

**Business Vision:** To empower users with clear, actionable insights into their financial health, leveraging Open Finance to simplify personal finance management.

# Recent Changes

## October 13, 2025 - Fix: Complete Invoice LineItems Extraction
- **CRITICAL FIX**: Resolved issue where invoice calculations were incorrect due to missing transaction data
- **Problem Identified**: Pluggy bills contain individual lineItems (transactions) that were not being saved
  - Previous implementation only saved bill totals and lineItem count, not individual transactions
  - This caused monthly invoice calculations to be incomplete and incorrect
- **Solution Implemented**:
  - Added `source` field to `cached_transactions` table to differentiate transaction origins (`transaction` vs `bill_lineitem`)
  - Added `billId` field to `cached_transactions` table to link lineItems back to their source bill
  - Enhanced `salvarNoCache()` function to extract all lineItems from bills and save them as individual transactions
  - Implemented deduplication logic to prevent duplicates between regular transactions and bill lineItems
  - Now captures all possible lineItem structures: `items`, `lineItems`, or `transactions` arrays in bills
- **Impact**: Invoice calculations now include ALL transactions from bills, ensuring accurate monthly totals
- **Migration**: Applied schema changes via `npm run db:push` successfully

## October 13, 2025 - GitHub Import & Replit Setup Complete
- Successfully imported project from GitHub to Replit
- Installed all dependencies (512 packages via npm install)
- Created PostgreSQL database and pushed schema with Drizzle ORM (8 tables)
- Configured development workflow: `npm run dev` on port 5000 with HMR
- Verified Vite configuration for Replit environment (host: 0.0.0.0, allowedHosts: true, HMR via WSS)
- Configured deployment for Autoscale (serverless) with build: `npm run build`, run: `npm start`
- Application is running successfully in Portuguese (Brazilian)
- Frontend accessible and responsive with dark theme
- All navigation working: Conectar Banco, Dashboard, Anexos, Configurações

## Previous Updates - Advanced Filters & Enhanced Documents System
- **NEW**: Implemented unified financial documents system
  - Added POST /api/files/manual endpoint for manual entries (no file upload required)
  - Manual entries saved to both `files` and `attachments` tables with type "manual"
  - Fixed frontend to use new endpoint instead of trying to upload text files
  - **Unified display**: All documents (manual entries + uploaded images + Supabase files) appear together in one table
  - Clear visual distinction: Manual entries show as "Manual" (green), uploaded/Supabase files show as "Imagem" (blue)
  - Eliminates confusion by showing all financial documents in a single, organized view
- **NEW**: Advanced filtering system for Attachments page
  - **Text search**: Real-time search by description or establishment name
  - **Type filter**: Filter by Manual entries or Image attachments
  - **Category filter**: Dynamic categories extracted from documents
  - **Date range filter**: Filter by initial and final dates
  - **Amount range filter**: Filter by minimum and maximum monetary values
  - **Smart sorting**: Sort by date, amount, or category (ascending/descending)
  - **Robust amount parsing**: Handles Brazilian (R$ 1.234,56) and international ($ 1,234.56) formats
  - **Collapsible UI**: Clean interface with expandable advanced filters
  - Production-ready with deterministic sorting and null-safe filtering
- Note: PLUGGY_CLIENT_ID and PLUGGY_CLIENT_SECRET are optional and can be configured via Settings UI

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture

**Framework**: React 18 with TypeScript and Vite.
**UI Component Library**: shadcn/ui, built on Radix UI primitives and styled with Tailwind CSS (new-york theme).
**State Management**: TanStack React Query for server state and caching; LocalStorage for client-side persistence, with bank-specific isolation.
**Routing**: Wouter for lightweight client-side routing.
**Design Patterns**: Component composition, custom hooks for logic separation, ref-based loading states, AbortController for request cancellation, and a cache-first data strategy.
**Attachments Display**:
- `client/src/hooks/useSupabaseFiles.ts`: React Query hook for Supabase files (30s auto-refresh)
- `client/src/components/SupabaseFilesTable.tsx`: Table component for attachments display
- `client/src/pages/Attachments.tsx`: Dedicated page for all attachments (local uploads + Supabase files)
- Dashboard focuses exclusively on banking data (transactions, invoices, charts)
- Attachments page displays both local files (FilesList) and Supabase processed files (SupabaseFilesTable)

## Backend Architecture

**Framework**: Express.js on Node.js with TypeScript.
**Server Configuration**: Runs on port 5000; production build uses esbuild; integrated Vite dev server for HMR.
**API Design**: RESTful endpoints under `/api`, proxying for Pluggy.ai, session-based architecture with in-memory caching, and Server-Sent Events (SSE) for real-time updates.
**Business Logic**: Includes advanced logic for invoice calculation, billing cycle detection, installment consolidation, and recurring transaction identification.
**Supabase Integration**: 
- `server/supabase-client.ts`: Smart Supabase client factory with config-change detection
- `/api/supabase/files`: Endpoint to fetch processed attachments from Supabase
- Auto-reconnection when credentials are updated via settings UI

## Data Storage

**Database**: PostgreSQL (Neon serverless).
**ORM**: Drizzle ORM with schema defined in `shared/db-schema.ts`.
**Tables**: `pluggy_items`, `cached_transactions`, `cached_invoices`, `cache_metadata`, `pluggy_config`, `supabase_config`, `files`, `attachments`.
**Migration Strategy**: Drizzle Kit manages schema migrations.
**Caching Strategy**: In-memory Map cache on backend (5-minute TTL); LocalStorage on frontend.
**Configuration**: Uses `DATABASE_URL` environment variable.

## Build and Deployment

**Development**: `npm run dev` on port 5000 with HMR.
**Production Build**: Frontend (`vite build`) and Backend (`esbuild`) outputs to `dist/`.
**Deployment**: Configured for Autoscale (serverless) on Replit, listening on port 5000.
**Vite Configuration**: Critical settings for Replit environment including `host: "0.0.0.0"`, `port: 5000`, `strictPort: true`, `allowedHosts: true`, and HMR client port/protocol.

# External Dependencies

**Pluggy.ai Banking API**:
- **Purpose**: Open Finance data aggregation for Brazilian banks.
- **Authentication**: Client ID and Client Secret (configurable via UI or environment variables).
- **Integration**: Custom Connect widget for bank authentication via QR code; manual pagination for data retrieval.

**Supabase**:
- **Purpose**: Storage backend for processed file attachments from N8N workflow.
- **Integration**: Configurable via settings interface; auto-syncs with dashboard.
- **Flow**: Upload → N8N OCR/AI Processing → Supabase Storage → Dashboard Display.
- **Client Management**: Smart client recreation on configuration changes (hash-based validation).

**N8N Webhook (Optional)**:
- **Purpose**: OCR and AI-powered image processing for receipts/documents.
- **Integration**: Configurable webhook URL via settings.

**UI Dependencies**:
- Radix UI, Tailwind CSS, Lucide React, date-fns, React Hook Form (with Zod), cmdk, Recharts, Framer Motion.

**Environment Variables**:
- `DATABASE_URL`: PostgreSQL connection string (CRIAR manualmente via Tools → Database).
- `PLUGGY_CLIENT_ID`, `PLUGGY_CLIENT_SECRET`: Pluggy API credentials.
- `N8N_WEBHOOK_URL`: N8N webhook endpoint.
- `SUPABASE_URL`, `SUPABASE_ANON_KEY`: Supabase credentials (optional).
**Configuration Priority**: Database-stored settings > Environment variables > HTTP headers.