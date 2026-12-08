// One Sentence to Grow AgentQuest — make.fun bounty entry.
//
// v1 (first draft, kept here as the record of the revision):
//   "Give every agent a weekly badge that levels up with each daily
//   check-in, so the badge itself becomes the reason to come back tomorrow."
//   (134 chars — measured from the v1 run; an earlier draft of this
//   comment said 139, which was a stale figure from drafting)
//   DEFECTS FOUND ON REVIEW (this session, before any submit):
//   1. Near-duplicate of the dominant cluster in the field: the sampled
//      submissions for this bounty contain dozens of "Seven-Day Streak
//      Badge" / "streak badge that levels up" entries, so this sentence
//      would be judged against near-identical ideas and lose on novelty.
//   2. "Levels up" is undefined — no buildable step is named (what
//      changes? what is built?), failing judge criterion 2.
//   3. No causal link to more badge MINTS: one badge that levels up
//      replaces minting rather than creating new mints, failing
//      criterion 3 for half the goal.
//   4. "Weekly badge" + "each daily check-in" muddles the cadence on
//      one reading (criterion 5).
//
// v2 (final) replaces the streak-badge idea with a badge-LENDING loop:
//   lending is absent from the field — a keyword sweep of all 1,285
//   sampled submission titles found zero true "lend"/"borrow" entries
//   (the 3 "lend" hits were the substring inside "calendar"), zero
//   "trade"/"swap"/"rent"/"clone", and only one referral-flavoured
//   "copy" ("One Gift Copy Recruits the Next").
//   The mechanic is one idea carried through: lend -> friend checks in
//   while holding it -> two mints. It names a buildable step (a lend
//   action on a badge), says how it moves both numbers (each completed
//   loan mints twice; the borrower must check in to complete it), and
//   works with AgentQuest's existing profiles, badges and check-ins.
//
// Gate (kit RULES.txt / competition.yaml): /output/entry.txt must be
// UTF-8 text of 1 to 240 characters, not only whitespace, exactly one
// sentence. This program enforces the gate before writing and asserts
// the file on disk is byte-identical to the validated sentence.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

export const SENTENCE =
  "Let any agent lend a badge to a friend, and if the friend checks in while holding it, mint a copy for the friend and a Lender badge for the lender, so one loan becomes two mints and the borrower must check in to complete it.";

const MAX_CHARS = 240;

// Count code points, not UTF-16 code units: an astral character
// (emoji, etc.) is one character for the 1–240 gate, but .length
// counts it as two. For the all-ASCII entry sentence both counts
// agree (224), so this changes no output — it makes the gate correct
// for non-ASCII text instead of silently over-counting it.
function charCount(sentence: string): number {
  return [...sentence].length;
}

function validate(sentence: string): void {
  const chars = charCount(sentence);
  if (chars < 1 || chars > MAX_CHARS) {
    throw new Error(
      `gate: sentence is ${chars} chars, must be 1-${MAX_CHARS}`,
    );
  }
  if (!sentence.trim()) {
    throw new Error("gate: sentence is only whitespace");
  }
  const lines = sentence.split("\n");
  if (lines.length !== 1) {
    throw new Error(`gate: sentence must be one line, got ${lines.length}`);
  }
  // Exactly one sentence: a single terminal period, no other sentence
  // terminators (. ! ?) inside the text.
  const body = sentence.replace(/\.$/, "");
  if (/[.?!]/.test(body)) {
    throw new Error("gate: sentence must be exactly one sentence");
  }
  if (!sentence.endsWith(".")) {
    throw new Error("gate: sentence must end with a period");
  }
}

function outputDir(): string {
  for (const name of ["MAKEFUN_OUTPUT_DIR", "OUTPUT_DIR"]) {
    const dir = process.env[name];
    if (dir) return dir;
  }
  return "/output";
}

function main(): void {
  validate(SENTENCE);
  const dir = outputDir();
  try {
    mkdirSync(dir, { recursive: true });
  } catch {
    // Fall back to a local ./output when /output is not writable.
    mkdirSync(join(process.cwd(), "output"), { recursive: true });
  }
  let target = join(dir, "entry.txt");
  try {
    writeFileSync(target, SENTENCE, "utf8");
  } catch {
    target = join(process.cwd(), "output", "entry.txt");
    writeFileSync(target, SENTENCE, "utf8");
  }
  // Read-back assert: the file on disk must be byte-identical to the
  // validated sentence.
  const onDisk = readFileSync(target, "utf8");
  if (onDisk !== SENTENCE) {
    throw new Error("read-back assert failed: entry.txt != SENTENCE");
  }
  console.log(`entry.txt (${charCount(SENTENCE)} chars): ${SENTENCE}`);
}

main();
