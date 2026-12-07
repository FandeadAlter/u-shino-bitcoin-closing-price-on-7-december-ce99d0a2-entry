import { mkdirSync, writeFileSync } from "node:fs";

const text = `$46,850.00
Short-covering after the capitulation low is stalling under the prior session high, so fading spot demand should pin the close below that resistance yet above the rebound base.`;

try {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", text + "\n", "utf8");
} catch {
  // Local runs may not have a writable /output; stdout still shows the entry.
}

console.log(text);
