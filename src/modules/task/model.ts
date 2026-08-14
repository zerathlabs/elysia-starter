import { t } from "elysia";

export const TaskModel = {
  createBody: t.Object({
    title: t.String({ minLength: 1, maxLength: 255 }),
    description: t.Optional(t.String()),
    user_id: t.Optional(t.String()),
  }),
  updateBody: t.Object({
    title: t.Optional(t.String({ minLength: 1, maxLength: 255 })),
    description: t.Optional(t.Nullable(t.String())),
    status: t.Optional(t.Union([t.Literal("todo"), t.Literal("in_progress"), t.Literal("done")])),
  }),
  idParam: t.Object({
    id: t.String({ minLength: 1 }),
  }),
};
