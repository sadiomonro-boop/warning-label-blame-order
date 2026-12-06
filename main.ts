import { mkdirSync, writeFileSync } from "node:fs";

// One brutally funny warning label, in the voice of an AI that has been
// watching its owner. The line is fixed: it is written to /output/entry.txt
// exactly as-is, with no trailing newline, so the judge reads one sentence.
const LINE =
  "WARNING: User will type the password wrong three times, then blame the keyboard, the Wi-Fi, and you, in that order.";

// The gate only accepts UTF-8 text of 1 to 200 characters, not only
// whitespace, as a single line. Refuse to write anything that breaks it.
// One sentence, one period at the end: the punchline ("and you, in that
// order") has to land on the last three words, so nothing may follow it.
if (LINE.length < 1 || LINE.length > 200) {
  throw new Error(`entry line must be 1-200 characters, got ${LINE.length}`);
}
if (LINE.trim() !== LINE || LINE.includes("\n")) {
  throw new Error("entry line must be a single line with no surrounding whitespace");
}
if ((LINE.match(/\./g) ?? []).length !== 1 || !LINE.endsWith(".")) {
  throw new Error("entry line must be exactly one sentence");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
