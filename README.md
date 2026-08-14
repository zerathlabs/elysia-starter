# Elysia SaaS Starter

A high-performance, type-safe, and modular Elysia.js starter template designed for modern SaaS products. Built with TypeScript, TypeBox, Kysely, PostgreSQL, Oxlint, Vitest, and evlog.

## 📖 Architecture & Developer Guide

For a complete step-by-step walkthrough on how to build features and write database queries in this starter, see the [Developer Guide (GUIDE.md)](./GUIDE.md).

---

## ⚡ Quick Start

### 1. Install Dependencies

```bash
pnpm install
```

### 2. Configure Environment

Copy `.env.example` to `.env`:

```bash
cp .env.example .env
```

### 3. Start Local PostgreSQL (Docker)

```bash
docker compose up -d
```

### 4. Run Database Migrations & Seeds

```bash
pnpm run db:migrate
pnpm run db:seed
```

### 5. Start Development Server

```bash
pnpm run dev
```

The server will start at `http://localhost:3000`.

- **API Base**: `http://localhost:3000/api`
- **Swagger Documentation**: `http://localhost:3000/swagger`

---

## 📁 Project Architecture

```
src/
├── app.ts                  # Elysia application setup, plugins (CORS, Swagger) & route mounting
├── index.ts                # Server startup & listener entry point
├── env.ts                  # Type-safe environment validation
├── db/                     # Type-safe Database layer (Kysely + PostgreSQL)
│   ├── index.ts            # Kysely client connection pool
│   ├── types.ts            # Database schema interfaces & types
│   ├── migrator.ts         # CLI migration runner
│   ├── seed.ts             # CLI seed runner
│   └── tables/             # Entity table definitions (user, task)
├── modules/
│   ├── index.ts            # Central API router aggregator (/api)
│   ├── health/             # System health check module (/api/health)
│   ├── task/               # Standard Task CRUD module (/api/tasks)
│   └── tables/             # Database schema inspector (/api/tables)
└── utils/
    ├── logger/             # Standardized structured logger (evlog wrapper)
    ├── response/           # Standardized API response helpers
    └── network.ts          # Local network IPv4 discovery utility
```

---

## 🛠️ Available Scripts

- `pnpm run dev`: Start dev server with watch mode (`tsx`)
- `pnpm run build`: Bundle the server to `dist/` (`tsdown`)
- `pnpm run start`: Run production build with `node`
- `pnpm run test`: Run test suite (`vitest`)
- `pnpm run check-types`: Run TypeScript compiler type-check (`tsc`)
- `pnpm run check`: Check and format code with Oxlint & Oxfmt
- `pnpm run db:migrate`: Run pending database migrations
- `pnpm run db:migrate:down`: Roll back the latest migration
- `pnpm run db:seed`: Seed database with initial data
