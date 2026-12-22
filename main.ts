import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const text = `I told my boss the parking gate was jammed, but really I was rescuing a shoebox of ducklings from the loading dock drain, and I nearly got caught when one peeped from inside my hoodie right as he asked if the gate was fixed.`;

if (text.length === 0) {
  throw new Error("Entry text is empty.");
}

if (text.length > 280) {
  throw new Error(`Entry text is ${text.length} characters; limit is 280.`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), text, "utf8");
