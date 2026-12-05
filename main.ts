import { join } from "node:path";
import { chmodSync, mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";

const callParts: string[] = [
  "BTC slides to $42,800 within 72 hours:",
  "every bounce into $46,000 meets trapped longs exiting,",
  "and forced selling still finds no spot bid.",
];

const callLine: string = callParts.join(" ");
const outputDir: string = "/output";
const outputFile: string = join(outputDir, "entry.txt");

mkdirSync(outputDir, { recursive: true, mode: 0o755 });
for (const entryName of readdirSync(outputDir)) {
  rmSync(join(outputDir, entryName), { recursive: true, force: true });
}
writeFileSync(outputFile, `${callLine}\n`, { encoding: "utf8", mode: 0o644 });
chmodSync(outputDir, 0o755);
chmodSync(outputFile, 0o644);
console.log(callLine);
console.log(`length=${callLine.length}`);
