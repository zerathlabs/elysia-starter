import { db } from "./index.js";

async function seed() {
  console.log("Seeding database...");

  const user = await db
    .insertInto("user")
    .values({
      id: crypto.randomUUID(),
      email: "alex@example.com",
      name: "Alex Johnson",
    })
    .returningAll()
    .executeTakeFirst();

  if (user) {
    await db
      .insertInto("task")
      .values([
        {
          id: crypto.randomUUID(),
          title: "Complete Elysia Starter",
          description: "Build the type-safe Elysia starter backend",
          status: "in_progress",
          user_id: user.id,
        },
        {
          id: crypto.randomUUID(),
          title: "Write documentation",
          description: "Create GUIDE.md and README.md",
          status: "todo",
          user_id: user.id,
        },
      ])
      .execute();
  }

  console.log("Database seeded successfully.");
  await db.destroy();
}

seed().catch((err) => {
  console.error("Failed to seed database:", err);
  process.exit(1);
});
