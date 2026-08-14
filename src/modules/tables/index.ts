import { Elysia } from "elysia";
import { db } from "../../db/index.js";
import { successResponse } from "../../utils/response/index.js";
import { sql } from "kysely";

export const tablesModule = new Elysia({ prefix: "/tables" }).get(
  "/",
  async () => {
    const result = await sql<{ table_name: string }>`
      SELECT table_name 
      FROM information_schema.tables 
      WHERE table_schema = 'public'
    `.execute(db);

    return successResponse(result.rows.map((row) => row.table_name));
  },
  {
    detail: {
      tags: ["Database"],
      summary: "Inspect public database tables",
    },
  },
);
