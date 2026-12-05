import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// The excuse a developer blurts out the instant the production database is gone.
const dir = dirname(fileURLToPath(import.meta.url));
const excuse = readFileSync(join(dir, "excuse.txt"), "utf-8").trim();

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", excuse, "utf-8");
console.log(excuse);
