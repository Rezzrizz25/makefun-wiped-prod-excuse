import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// The excuse a developer blurts out the instant the production database is gone.
const dir = dirname(fileURLToPath(import.meta.url));
const excusePath = join(dir, "excuse.txt");
let excuse: string;
try {
  excuse = readFileSync(excusePath, "utf-8").trim();
} catch {
  console.error(`Error: excuse.txt not found at ${excusePath}`);
  process.exit(1);
}

if (excuse.length === 0) {
  console.error("Error: excuse is empty — excuse.txt must contain the one-liner.");
  process.exit(1);
}
if (excuse.length > 140) {
  console.error(
    `Error: excuse is ${excuse.length} characters, over the 140-character limit.`,
  );
  process.exit(1);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", excuse, "utf-8");
console.log(`${excuse} (${excuse.length} chars)`);
