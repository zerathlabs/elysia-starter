# Developer Guide & Architecture (Elysia SaaS Starter)

Welcome to the Elysia SaaS Starter. This starter is designed for building fast, type-safe, and scalable backend services for SaaS products using **Feature-Based (Modular / Vertical Slice) Architecture**, **Kysely** for PostgreSQL access, **TypeBox (`t`)** for high-performance schema validation, **Swagger / OpenAPI**, and **evlog** for structured logging.

---

## 📁 Project Structure

```text
elysia-starter/
├── docker-compose.yml       # Local PostgreSQL database container setup
├── GUIDE.md                 # Developer & Architecture guide
├── README.md                # Quickstart & documentation
├── package.json             # Root dependency manifest
├── .oxlintrc.json           # Oxlint configuration
├── .oxfmtrc.json            # Oxfmt configuration
├── src/
│   ├── app.ts               # Elysia application setup, plugins, & error handling
│   ├── index.ts             # Server entry point
│   ├── env.ts               # Type-safe environment variables (Zod + T3-Env)
│   ├── db/                  # Type-safe Database layer (Kysely)
│   │   ├── index.ts         # Kysely client & connection pool
│   │   ├── types.ts         # Central aggregator for Database interface
│   │   ├── migrator.ts      # Kysely Migrator runner
│   │   ├── seed.ts          # Seeder script
│   │   └── tables/          # Table interfaces (singular entity naming)
│   ├── modules/             # Feature Modules (Vertical Slices)
│   │   ├── index.ts         # Central API router aggregator (mounted at /api)
│   │   ├── health/          # System health check module
│   │   ├── task/            # Task CRUD module (model.ts, service.ts, index.ts)
│   │   └── tables/          # Database schema inspector
│   └── utils/
│       ├── logger/          # Structured logger (evlog wrapper)
│       └── response/        # API response formatters (successResponse, errorResponse)
└── tests/                   # Vitest unit & integration test suite
```

---

## 🐳 Running PostgreSQL via Docker

Start a local PostgreSQL 17 container:

```bash
docker compose up -d
```

Connection details:

- **Host**: `localhost:5432`
- **Database**: `elysia_starter_db`
- **User / Password**: `postgres` / `postgres`
- **Connection String**: `postgresql://postgres:postgres@localhost:5432/elysia_starter_db`

---

## 🗄️ Database Layer & Naming Conventions

### Singular Table Naming & Barrel Export

Tables use **singular names** (`user`, `task`). All entity types are exported from `src/db/tables/index.ts`:

```ts
import { db } from "@/db/index.js";
import type { NewTask, Task, User } from "@/db/tables/index.js";
```

---

## 🧩 Feature Module Example (`task`)

The `task` module demonstrates complete CRUD operations using the 3-file pattern:

### 1. `model.ts` (TypeBox Schemas)

```ts
import { t } from "elysia";

export const TaskModel = {
  createBody: t.Object({
    title: t.String({ minLength: 1, maxLength: 255 }),
    description: t.Optional(t.String()),
    user_id: t.Optional(t.String()),
  }),
  idParam: t.Object({ id: t.String({ minLength: 1 }) }),
};
```

### 2. `service.ts` (Kysely Data Layer)

```ts
import { db } from "@/db/index.js";
import type { Task } from "@/db/tables/index.js";

export abstract class TaskService {
  static async list(): Promise<Task[]> {
    return await db.selectFrom("task").selectAll().execute();
  }
}
```

### 3. `index.ts` (Elysia Plugin Controller)

```ts
import { Elysia } from "elysia";
import { successResponse } from "@/utils/response/index.js";
import { TaskModel } from "./model.js";
import { TaskService } from "./service.js";

export const taskModule = new Elysia({ prefix: "/tasks" })
  .get("/", async () => {
    const tasks = await TaskService.list();
    return successResponse(tasks);
  })
  .post(
    "/",
    async ({ body }) => {
      const task = await TaskService.create(body);
      return successResponse(task, 201);
    },
    { body: TaskModel.createBody },
  );
```

---

## 💻 CLI Commands

| Command                    | Description                               |
| -------------------------- | ----------------------------------------- |
| `docker compose up -d`     | Launch local PostgreSQL container         |
| `pnpm run dev`             | Start dev server with watch mode (`tsx`)  |
| `pnpm run build`           | Build production bundle (`tsdown`)        |
| `pnpm run test`            | Run unit and integration tests (`vitest`) |
| `pnpm run check-types`     | Typecheck codebase (`tsc --noEmit`)       |
| `pnpm run check`           | Format and lint code (`oxlint` + `oxfmt`) |
| `pnpm run db:migrate`      | Run database migrations                   |
| `pnpm run db:migrate:down` | Rollback last database migration          |
| `pnpm run db:seed`         | Seed database with sample data            |
