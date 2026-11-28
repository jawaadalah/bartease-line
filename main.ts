// Bartease — one word for your Wi-Fi.
//
// The word: the signal bars are full, the page never loads.
// They are not dead. They are teasing you — full bars, zero
// internet, the oldest betrayal in every home network.
//
// Entry contract (u-tuan-muda-one-word-for-your-wi-fi-a1b4fd72):
//   /output/entry.txt holds one word, 1-20 characters, no spaces.
//   Bartease is an invented compound (bar + tease): no dictionary
//   word, so it cannot collide with a house anchor text.
import { mkdirSync, writeFileSync } from "node:fs";

const WORD = "Bartease";

function main(): void {
  if (!/^[^\s]{1,20}$/.test(WORD)) {
    throw new Error(`entry word fails the 1-20 char single-word gate: ${WORD}`);
  }
  mkdirSync("/output", { recursive: true });
  // No trailing newline: bytes are the tie-break, and 8 bytes is the
  // smallest honest form of this word.
  writeFileSync("/output/entry.txt", WORD, "utf8");
}

main();
