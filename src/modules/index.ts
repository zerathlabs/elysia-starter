import { Elysia } from "elysia";
import { healthModule } from "./health/index.js";
import { tablesModule } from "./tables/index.js";
import { taskModule } from "./task/index.js";

export const apiRouter = new Elysia({ prefix: "/api" })
  .use(healthModule)
  .use(taskModule)
  .use(tablesModule);
