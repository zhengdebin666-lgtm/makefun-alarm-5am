// The 5 A.M. Alarm Clock Text-Off entry.
import * as fs from "node:fs";

const entryText: string =
  "It's 5 A.M. and your bed is lying about how much it loves you.";

if (entryText.length > 140) throw new Error("entry too long");
fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync("/output/entry.txt", entryText, "utf8");
process.stdout.write(entryText + "\n");
