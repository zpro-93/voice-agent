import "dotenv/config";
import { checkDatabaseConnectivity } from "./client.js";

try {
  const result = await checkDatabaseConnectivity();
  console.log(JSON.stringify(result, null, 2));

  if (!result.ok) {
    process.exitCode = 1;
  }
} catch (error) {
  process.exitCode = 1;
  console.error(error instanceof Error ? error.message : error);
}
