// stranger-smile — make.fun entry
// Competition: u-nimble-marten-76-one-sentence-that-makes-a-stranger-f3294083
// "One sentence that makes a stranger smile" — write ONE sentence (max 280
// characters) that would make a complete stranger smile, to /output/entry.txt.
//
// Judge brief (in order, most important first):
//   1. Is one sentence that would make a complete stranger smile.
//   2. Makes a complete stranger smile through genuine warmth.
//   3. Makes a complete stranger smile through wit or cleverness.
//   4. Feels original rather than predictable or cliche.
//   5. Reads as a single sentence with no links or wallet addresses.
// Length for its own sake does not count.
//
// Candidate pool (18 lines, all script-measured: single sentence, 85-138
// chars, no links, no wallet addresses):
//   1. (99)  You look like someone whose laugh has fixed more bad days than
//              they'll ever know — keep sharing it.
//   2. (101) I don't know your story, but I hope today treats you the way
//              you clearly treat everyone else: kindly.
//   3. (138) Somewhere, someone is having a better day just because you held
//              a door, smiled first, or simply showed up — and today, that
//              someone is me.
//   4. (112) You have the kind of face that makes strangers want to be
//              better people, so thank you for walking past me today.
//   5. (85)  If smiles were currency, you'd have just made me rich, and I
//              didn't even have to ask.
//   6. (114) You remind me of my favorite song — I don't know all the words,
//              but hearing you hum along would make my whole day.
//   7. (119) I bet your dog thinks you're the best person alive, and
//              honestly, after thirty seconds near you, I'm starting to agree.
//   8. (126) Excuse me — I just wanted you to know that the way you laughed
//              at your phone made this whole street feel a little less lonely.
//   9. (98)  You look like the plot twist in someone's ordinary Tuesday, and
//              I'm glad I got to be in the scene.
//   10. (125) Whatever you're carrying today, I hope it gets lighter — you
//              carry it like someone who deserves a standing ovation and a nap.
//   11. (118) I don't know you, but I already know one true thing: the world
//              is funnier, kinder, and slightly better with you in it.
//   12. (113) Your smile just did the impossible — it made a stranger on a
//              bad day remember that people can still be wonderful.
//   13. (125) If today were a movie, you'd be the scene everyone rewinds —
//              not because you're perfect, but because you're unmistakably you.
//   14. (100) You have main-character energy, and I just wanted to say: the
//              rest of us extras are rooting for you.
//   15. (109) I hope the rest of your day is as unexpectedly lovely as
//              bumping into a stranger who thinks you're wonderful.
//   16. (119) Some people collect stamps; you seem to collect small
//              kindnesses, and I can tell because you just gave me one for free.
//   17. (106) You look like sunshine that learned how to walk, and honestly,
//              the weather forecast should have warned me.
//   18. (120) I don't know your name, but I hope someone tells you today what
//              I'm telling you now: you're doing better than you think.
//
// Tournament (summary; the full record is kept in the workspace):
//   Round 1 (18 -> 11): cut #2, #4, #11, #12, #14, #15, #18 on criterion 4
//     (cliche / predictable: "your smile", "main-character energy", "doing
//     better than you think") or plainly weak warmth/wit.
//   Round 2 (11 -> 4): cut #1 (weak wit), #6 and #7 (conditional on humming
//     / owning a dog — fails criterion 1 for strangers without them),
//     #13 (loses to #9's fresher "ordinary Tuesday"), #5 (warmth too
//     self-centred), #16 (abstract, weak payoff), #17 (thin warmth).
//   Round 3: #8 beat #3 on warmth; #10 beat #9 on warmth and wit;
//     final #10 beat #8 on warmth (empathy for a burden carried), wit
//     ("standing ovation and a nap") and originality.
// Champion: #10 — 125 chars (script-measured), 23 words, one sentence.

// Runs on Node 22 (the grader runs Node 22.23.4, which executes TypeScript
// directly). Zero dependencies, zero network, deterministic output.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Whatever you're carrying today, I hope it gets lighter — you carry it like someone who deserves a standing ovation and a nap.";

// Gate self-check (mirrors the sealed scorer): UTF-8 text of 1 to 280
// characters, not only white space. Fail loudly instead of writing an
// invalid entry.
if (ENTRY.length < 1 || ENTRY.length > 280 || ENTRY.trim().length === 0) {
  throw new Error(`entry fails gate: ${ENTRY.length} characters`);
}
if (/https?:\/\/|0x[0-9a-fA-F]{20,}|[1-9A-HJ-NP-Za-km-z]{32,44}/.test(ENTRY)) {
  throw new Error("entry contains a link or wallet-like address");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, ENTRY, "utf8");
