import { fileURLToPath } from "node:url";
import { defineConfig } from "vitest/config";

export default defineConfig({
  resolve: {
    alias: {
      "@telugu-agent/db": fileURLToPath(new URL("../../packages/db/src/index.ts", import.meta.url)),
      "@telugu-agent/schema": fileURLToPath(
        new URL("../../packages/schema/src/index.ts", import.meta.url)
      )
    }
  },
  test: {
    environment: "node"
  }
});
