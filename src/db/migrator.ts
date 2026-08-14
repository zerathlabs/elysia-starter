import * as path from "node:path";
import { promises as fs } from "node:fs";
import { FileMigrationProvider, Migrator } from "kysely";
import { db } from "./index.js";

const migrator = new Migrator({
  db,
  provider: new FileMigrationProvider({
    fs,
    path,
    migrationFolder: path.join(import.meta.dirname, "migrations"),
  }),
});

async function run() {
  const action = process.argv[2] || "latest";

  if (action === "latest") {
    const { error, results } = await migrator.migrateToLatest();
    results?.forEach((it) => {
      if (it.status === "Success") {
        console.log(`Migration "${it.migrationName}" executed successfully.`);
      } else if (it.status === "Error") {
        console.error(`Failed to execute migration "${it.migrationName}".`);
      }
    });

    if (error) {
      console.error("Failed to migrate:");
      console.error(error);
      process.exit(1);
    }
  } else if (action === "down") {
    const { error, results } = await migrator.migrateDown();
    results?.forEach((it) => {
      if (it.status === "Success") {
        console.log(`Migration "${it.migrationName}" rolled back successfully.`);
      } else if (it.status === "Error") {
        console.error(`Failed to roll back migration "${it.migrationName}".`);
      }
    });

    if (error) {
      console.error("Failed to roll back migration:");
      console.error(error);
      process.exit(1);
    }
  }

  await db.destroy();
}

run();
