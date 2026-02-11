# Aguatlas - Water Resource Mapping Tool

## Overview
Aguatlas is a full-stack web application that provides an interactive map and information about water resources (reservoirs and rivers) in Spain. It includes data on reservoir levels, river conditions, grants/subsidies, and alerts.

## Architecture
- **Frontend**: React 18 with Vite, TailwindCSS, Leaflet maps, shadcn/ui components
- **Backend**: Express 5 server with TypeScript (tsx)
- **Database**: PostgreSQL with Drizzle ORM
- **Routing**: wouter (client-side), Express (server-side API)

## Project Structure
```
client/          - React frontend (Vite)
server/          - Express backend
  index.ts       - Server entry point (port 5000)
  routes.ts      - API routes
  db.ts          - Database connection
  storage.ts     - Data access layer
  vite.ts        - Vite dev middleware
  static.ts      - Static file serving (production)
shared/          - Shared types and schema
  schema.ts      - Drizzle schema definitions
  routes.ts      - Shared route definitions
script/          - Build scripts
  build.ts       - Production build (esbuild + vite)
```

## Key Commands
- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run db:push` - Push schema changes to database

## Database
Uses PostgreSQL via Drizzle ORM. Tables: reservoirs, rivers, grants, alerts.
The database is seeded automatically on first run with ~300 reservoirs and river data.
