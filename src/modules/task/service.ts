import { db } from "../../db/index.js";
import type { Task } from "../../db/tables/index.js";

export abstract class TaskService {
  static async list(): Promise<Task[]> {
    return await db.selectFrom("task").selectAll().execute();
  }

  static async findById(id: string): Promise<Task | undefined> {
    return await db.selectFrom("task").selectAll().where("id", "=", id).executeTakeFirst();
  }

  static async create(data: {
    title: string;
    description?: string;
    user_id?: string;
  }): Promise<Task> {
    return await db
      .insertInto("task")
      .values({
        id: crypto.randomUUID(),
        title: data.title,
        description: data.description ?? null,
        status: "todo",
        user_id: data.user_id ?? null,
      })
      .returningAll()
      .executeTakeFirstOrThrow();
  }

  static async update(
    id: string,
    data: {
      title?: string;
      description?: string | null;
      status?: "todo" | "in_progress" | "done";
    },
  ): Promise<Task | undefined> {
    return await db
      .updateTable("task")
      .set({
        ...(data.title !== undefined && { title: data.title }),
        ...(data.description !== undefined && { description: data.description }),
        ...(data.status !== undefined && { status: data.status }),
        updated_at: new Date().toISOString(),
      })
      .where("id", "=", id)
      .returningAll()
      .executeTakeFirst();
  }

  static async delete(id: string): Promise<boolean> {
    const result = await db.deleteFrom("task").where("id", "=", id).executeTakeFirst();
    return Number(result.numDeletedRows) > 0;
  }
}
