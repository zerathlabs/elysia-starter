import { cors } from "@elysiajs/cors";
import { openapi } from "@elysiajs/openapi";
import { Elysia } from "elysia";
import { env } from "./env.js";
import { apiRouter } from "./modules/index.js";
import { errorResponse } from "./utils/response/index.js";

export const app = new Elysia()
  .use(
    cors({
      origin: env.CORS_ORIGIN,
    }),
  )
  .use(
    openapi({
      path: "/swagger",
      documentation: {
        info: {
          title: "Elysia SaaS Starter API",
          version: "1.0.0",
          description: "Type-safe high-performance Elysia.js SaaS starter backend",
        },
      },
    }),
  )
  .onError(({ error, code, set }) => {
    if (code === "NOT_FOUND") {
      set.status = 404;
      return errorResponse("Route Not Found", { code });
    }
    set.status = 500;
    const message =
      env.NODE_ENV === "production" ? "Internal Server Error" : (error as Error).message;
    return errorResponse(message, { code });
  })
  .get("/", () => "OK")
  .use(apiRouter);
