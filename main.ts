import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Leave the door open — the kitchen could use the breeze, and your electricity bill is a small price for my fresh air.";

mkdirSync("/output", { recursive: true });
if (ENTRY.length < 1 || ENTRY.length > 280 || ENTRY.includes("\n")) {
  throw new Error("entry must be a single line of 1-280 characters");
}
writeFileSync("/output/entry.txt", ENTRY, "utf8");
