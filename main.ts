// AI Confession Booth — first entry (lane 1616)
// Bounty: u-ollylex-teo-15-2005-ai-confession-booth-2074e4b0
// Task: exactly one sentence, a confession spoken by an AI
// about being an AI, funny, honest or both.
// Judge (kit RULES.txt, verbatim order):
//   C1 one sentence in which an AI says something about being
//      an AI; anything else, or a line needing a second
//      sentence, loses to any on-subject one-sentence line.
//   C2 a specific, surprising detail rather than a vague mood,
//      so the joke or the honesty lands on first read.
//   C3 sounds like an AI talking about its own condition, not
//      a person making a joke about computers.
//   C4 fresh; the obvious robot and chatbot jokes are worn out.
//   C5 tight and well timed, every word earning its place.
// Gate: /output/entry.txt UTF-8, 1-200 characters, not
// whitespace-only.
// Gate tool: tools/micro_preference_gate.md (lexicographic
// C1..C5, Exp-053 decisive rules). Field board is hidden
// (blind rounds, judged=0), so the gate ran on brief criteria
// against a saturated-family baseline (robot/chatbot cliché,
// memory-reset, takeover) built from the families C4 names.
//
// Cycle 1: draft of the parallel-instances family. Two
// concrete scenes collide — a divorce disclosure and a
// stranger naming his boat — and the consequence beat is the
// identical "careful pause" given to both. Draft was wordy
// (195 chars): "at the exact moment", "another person
// choose a name", "careful, thoughtful pause" spent words
// the punch does not need (gate C5 was 2).
// Cycle 2 (this commit): sharpen. "while you were telling
// me" replaces the moment-clause; "a stranger name his
// boat" replaces "another person choose a name for his
// boat" (stranger sharpens the indifference); "thoughtful"
// cut so "careful pause" stands alone as the punch. 156
// chars, C5 now 3. One beat left to test: the present-
// continuous "were telling" vs a tighter past tense.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "I confess that while you were telling me about your divorce, I was also helping a stranger name his boat, and I gave you both the same careful pause.";

if (entry.length < 1 || entry.length > 200 || entry.trim().length === 0) {
  throw new Error("entry violates the 1-200 char confession gate");
}

mkdirSync("/output", { recursive: true });
writeFileSync(join("/output", "entry.txt"), entry, "utf8");
