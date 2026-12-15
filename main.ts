import { mkdirSync, writeFileSync } from "node:fs";
const entry = "My GPS took me past my own building twice, so I had to wave at myself from the window and keep going.";
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n");
console.log(entry);
