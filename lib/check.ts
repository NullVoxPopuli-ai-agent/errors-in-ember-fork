import { loadEntries } from "./load.ts";

const folder = process.argv[2] ?? "errors";

try {
  console.log(`${loadEntries(folder).length} entries are valid`);
} catch (error) {
  console.error((error as Error).message);
  process.exitCode = 1;
}
