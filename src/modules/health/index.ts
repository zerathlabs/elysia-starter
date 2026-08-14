import { Elysia, t } from "elysia";
import { db } from "../../db/index.js";
import { successResponse } from "../../utils/response/index.js";
import { sql } from "kysely";

export const healthModule = new Elysia({ prefix: "/health" }).get(
  "/",
  async () => {
    let dbStatus = "connected";
    try {
      await sql`SELECT 1`.execute(db);
    } catch {
      dbStatus = "disconnected";
    }

    return successResponse({
      status: "ok",
      uptime: process.uptime(),
      timestamp: new Date().toISOString(),
      database: dbStatus,
    });
  },
  {
    detail: {
      tags: ["Health"],
      summary: "System health check",
    },
    response: t.Object({
      success: t.Boolean(),
      data: t.Object({
        status: t.String(),
        uptime: t.Number(),
        timestamp: t.String(),
        database: t.String(),
      }),
    }),
  },
);
