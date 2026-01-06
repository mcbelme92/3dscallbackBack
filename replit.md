# 3DS Monitor

## Overview

A real-time webhook monitoring dashboard for 3DS (3D Secure) authentication callbacks. The application receives payment authentication webhooks, stores them in a PostgreSQL database, and displays them in a modern React dashboard with automatic polling every 2 seconds.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Routing**: Wouter (lightweight alternative to React Router)
- **State Management**: TanStack React Query for server state with 2-second polling interval
- **Styling**: Tailwind CSS with custom design tokens and CSS variables
- **UI Components**: shadcn/ui component library (New York style) built on Radix UI primitives
- **Animations**: Framer Motion for smooth list item animations
- **Build Tool**: Vite with path aliases (`@/` for client/src, `@shared/` for shared code)

### Backend Architecture
- **Runtime**: Node.js with Express.js
- **Language**: TypeScript with ES modules
- **API Structure**: RESTful endpoints defined in `shared/routes.ts` with Zod validation
- **Key Endpoints**:
  - `POST /3ds/callback` - Receives external 3DS authentication webhooks
  - `GET /api/callbacks` - Lists all stored callbacks
  - `GET /api/3ds/status/:md` - Gets callback status by merchant descriptor (MD)

### Data Storage
- **Database**: PostgreSQL with Drizzle ORM
- **Schema Location**: `shared/schema.ts`
- **Tables**:
  - `callbacks` - Stores webhook payloads with `id`, `md` (merchant descriptor), `body` (JSONB), `createdAt`
- **Migrations**: Managed via `drizzle-kit push` command

### Project Structure
```
├── client/           # React frontend
│   └── src/
│       ├── components/   # UI components including shadcn/ui
│       ├── hooks/        # Custom React hooks
│       ├── lib/          # Utilities and query client
│       └── pages/        # Route pages
├── server/           # Express backend
│   ├── db.ts         # Database connection
│   ├── routes.ts     # API route handlers
│   ├── storage.ts    # Data access layer
│   └── static.ts     # Static file serving
├── shared/           # Shared code between client/server
│   ├── routes.ts     # API route definitions with Zod schemas
│   └── schema.ts     # Drizzle database schema
└── migrations/       # Database migrations
```

### Development vs Production
- **Development**: Uses Vite dev server with HMR, serves from `client/` directory
- **Production**: Builds client to `dist/public/`, bundles server to `dist/index.cjs` using esbuild

## External Dependencies

### Database
- **PostgreSQL**: Required via `DATABASE_URL` environment variable
- **Connection**: Uses `pg` Pool with Drizzle ORM wrapper

### Key NPM Packages
- **drizzle-orm** / **drizzle-kit**: Database ORM and migration tooling
- **@tanstack/react-query**: Async state management with polling
- **framer-motion**: Animation library for UI transitions
- **date-fns**: Date formatting utilities
- **zod**: Runtime type validation for API contracts
- **Radix UI**: Accessible component primitives (via shadcn/ui)

### Replit-Specific
- **@replit/vite-plugin-runtime-error-modal**: Error overlay in development
- **@replit/vite-plugin-cartographer**: Development tooling
- **@replit/vite-plugin-dev-banner**: Development environment indicator