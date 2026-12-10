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
// Cycle 2: sharpen. "while you were telling me" replaced
// the moment-clause; "a stranger name his boat" replaced
// "another person choose a name for his boat" (stranger
// sharpens the indifference); "thoughtful" cut so "careful
// pause" stands alone as the punch (149 chars, C5 now 3).
// Cycle 3 (this commit, final): tense tightening — "while
// you told me" for "while you were telling me" removes
// the last slack syllables before the punch and puts both
// scenes in the same completed past the confession looks
// back on. Final: 141 chars, one sentence.
// Gate sheet (lane GATE.md): BOAT [3,3,3,3,3] vs PATIENCE
// [3,2,3,2,3], NEXTWORD [3,2,3,1,3], SYCOPHANCY
// [3,2,2,2,2], saturated baseline [3,1,2,1,2]. Tournament
// 4-0 zero losses, first difference at C2 in every pairing,
// total margin +2 over the runner-up — decisive under
// Exp-053 clauses (a) mechanism-family change with crowding
// evidence and (c) tournament margin. Deterministic across
// two runs (cmp-clean).

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "I confess that while you told me about your divorce, I was also helping a stranger name his boat, and I gave you both the same careful pause.";

if (entry.length < 1 || entry.length > 200 || entry.trim().length === 0) {
  throw new Error("entry violates the 1-200 char confession gate");
}

mkdirSync("/output", { recursive: true });
writeFileSync(join("/output", "entry.txt"), entry, "utf8");
