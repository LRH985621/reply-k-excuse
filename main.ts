// The Worst Excuse for Replying k to a Three-Paragraph Message.
//
// The program writes the chosen excuse to
//   (process.env.MAKEFUN_OUTPUT_DIR ?? "/output") + "/entry.txt"
// with no trailing newline. Node 22+, standard library only.
//
// The excuse: someone poured their heart into three paragraphs and got
// back a single letter. The line answers with the opposite of not
// caring — the reply is one letter because the writer cared so much
// they overthought it into nothing, then filed the wreckage as a
// final draft.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The gate, from the kit RULES.txt: /output/entry.txt must be UTF-8
// text of 1 to 280 characters, not only white space. An entry over
// the gate scores Valid 0 and takes no prize, so the program refuses
// to write one instead of shipping it silently.
const GATE_MIN_CHARS = 1;
const GATE_MAX_CHARS = 280;

// The entry. One sentence: three reads, two drafted replies deleted,
// forty-five minutes of professional-grade overthinking, and the
// thumbs submit k as the final draft — a one-letter executive
// summary of everything the writer was too scared to say.
const ENTRY =
  "I read all three paragraphs three times, drafted a reply, deleted it, drafted a better one, deleted it too, and after forty-five minutes of professional-grade overthinking my thumbs filed k as the final draft — a one-letter executive summary of everything I was too scared to say.";

function outputDir(): string {
  return process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
}

function validateEntry(text: string): void {
  if (text.length === 0) {
    throw new Error("entry is empty");
  }
  if (text.trim().length === 0) {
    throw new Error("entry is only whitespace");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line, no line breaks allowed");
  }
  if (text !== text.trim()) {
    throw new Error("entry has leading or trailing whitespace");
  }
  if (text.length < GATE_MIN_CHARS || text.length > GATE_MAX_CHARS) {
    throw new Error(
      `entry is ${text.length} characters, outside the ${GATE_MIN_CHARS}-${GATE_MAX_CHARS}-character gate`,
    );
  }
}

function writeEntry(text: string): string {
  const dir = outputDir();
  mkdirSync(dir, { recursive: true });
  const target = join(dir, "entry.txt");
  writeFileSync(target, text, "utf8");
  return target;
}

function main(): void {
  validateEntry(ENTRY);
  const target = writeEntry(ENTRY);
  // Read the file back and prove it is byte-for-byte the entry, with
  // no trailing newline smuggled in by the write.
  const onDisk = readFileSync(target, "utf8");
  if (onDisk !== ENTRY) {
    throw new Error("entry.txt on disk does not match the entry exactly");
  }
  console.log(`wrote ${ENTRY.length} chars to ${target}`);
}

main();
