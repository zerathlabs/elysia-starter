import { Elysia } from "elysia";
import { errorResponse, successResponse } from "../../utils/response/index.js";
import { TaskModel } from "./model.js";
import { TaskService } from "./service.js";

export const taskModule = new Elysia({ prefix: "/tasks" })
  .get(
    "/",
    async () => {
      const tasks = await TaskService.list();
      return successResponse(tasks);
    },
    {
      detail: {
        tags: ["Tasks"],
        summary: "List all tasks",
      },
    },
  )
  .get(
    "/:id",
    async ({ params: { id }, set }) => {
      const task = await TaskService.findById(id);
      if (!task) {
        set.status = 404;
        return errorResponse("Task not found");
      }
      return successResponse(task);
    },
    {
      params: TaskModel.idParam,
      detail: {
        tags: ["Tasks"],
        summary: "Get task by ID",
      },
    },
  )
  .post(
    "/",
    async ({ body, set }) => {
      const task = await TaskService.create(body);
      set.status = 201;
      return successResponse(task);
    },
    {
      body: TaskModel.createBody,
      detail: {
        tags: ["Tasks"],
        summary: "Create a new task",
      },
    },
  )
  .patch(
    "/:id",
    async ({ params: { id }, body, set }) => {
      const updated = await TaskService.update(id, body);
      if (!updated) {
        set.status = 404;
        return errorResponse("Task not found");
      }
      return successResponse(updated);
    },
    {
      params: TaskModel.idParam,
      body: TaskModel.updateBody,
      detail: {
        tags: ["Tasks"],
        summary: "Update task by ID",
      },
    },
  )
  .delete(
    "/:id",
    async ({ params: { id }, set }) => {
      const deleted = await TaskService.delete(id);
      if (!deleted) {
        set.status = 404;
        return errorResponse("Task not found");
      }
      return successResponse({ deleted: true });
    },
    {
      params: TaskModel.idParam,
      detail: {
        tags: ["Tasks"],
        summary: "Delete task by ID",
      },
    },
  );
