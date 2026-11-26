import { writeFileSync, mkdirSync } from "node:fs";

const entryText = "Roomblank (n.): walking into a room and forgetting what you came for.".trim();

if (entryText.length < 1 || entryText.length > 140) {
  throw new Error(`Entry length ${entryText.length} is outside the 1-140 gate.`);
}

const outputDir = "/output";
const outputPath = `${outputDir}/entry.txt`;

mkdirSync(outputDir, { recursive: true });
writeFileSync(outputPath, entryText, "utf8");
console.log(`Wrote ${entryText.length} characters to ${outputPath}`);
