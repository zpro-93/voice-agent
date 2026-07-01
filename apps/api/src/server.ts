import { buildApp } from "./app.js";

const app = await buildApp({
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
  process.exit(1);
}

for (const signal of ["SIGINT", "SIGTERM"] as const) {
  process.on(signal, async () => {
    await app.close();
    process.exit(0);
  });
}
