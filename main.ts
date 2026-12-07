import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The entry: one sentence excusing another delay of the studio's biggest game.
const ENTRY =
  "Our biggest game is delayed again because the final boss unionized, demanded overtime, and refuses to be beaten until we fix the lighting in his lair.";

function checkEntry(text: string): void {
  if (text.trim().length === 0) {
    throw new Error("entry must not be blank");
  }
  if (text.length < 1 || text.length > 200) {
    throw new Error(`entry is ${text.length} characters, must be 1-200`);
  }
  if (/[\r\n]/.test(text)) {
    throw new Error("entry must fit on a single line");
  }
  if (text !== text.trim()) {
    throw new Error("entry must not start or end with whitespace");
  }
  const sentenceEnds = text.split("").filter((ch) => ch === "." || ch === "!" || ch === "?").length;
  if (sentenceEnds !== 1 || !/[.!?]$/.test(text)) {
    throw new Error("entry must be exactly one sentence");
  }
}

checkEntry(ENTRY);

const outputPath = process.env.MAKEFUN_OUTPUT ?? "/output/entry.txt";
mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, ENTRY + "\n", "utf8");
console.log(`wrote ${ENTRY.length} characters to ${outputPath}`);
