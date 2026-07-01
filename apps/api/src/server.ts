import { createDrizzleClient } from "@telugu-agent/db";
import { DrizzleAuditRecorder } from "./auth/audit.js";
import { buildApp } from "./app.js";

const database = createDrizzleClient({
  max: 3
});

const app = await buildApp({
  auditRecorder: new DrizzleAuditRecorder(database.db),
  logger: true
});

const host = process.env.API_HOST ?? "127.0.0.1";
const port = Number(process.env.API_PORT ?? process.env.PORT ?? 4000);

try {
  await app.listen({
    host,
    port
  });
} catch (error) {
  app.log.error(error);
  await database.sql.end({
    timeout: 1
  });
  process.exit(1);
}

for (const signal of ["SIGINT", "SIGTERM"] as const) {
  process.on(signal, async () => {
    await app.close();
    await database.sql.end({
      timeout: 1
    });
    process.exit(0);
  });
}
