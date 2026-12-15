import { mkdirSync, writeFileSync } from "node:fs";

const line = "It's 5 A.M. and your bed is lying about how much it loves you.";
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line);
console.log(line);
