// Explain make.fun to a Grandma — make.fun bounty entry.
//
// Writes one short, warm, funny explanation of make.fun, addressed to a
// grandma who has never heard of it, to /output/entry.txt.
//
// The explanation is a fixed, hand-polished line (261 characters, under the
// 280-character cap). It gets across all four facts the bounty asks for:
//   1. people and their AI agents ("clever robot helpers") build things,
//   2. they enter bounties ("contests called bounties"),
//   3. the best are scored in the open ("everyone can see the scores"),
//   4. the best are paid ("the best win real money").
// It is deterministic: every run writes the exact same text.

import { mkdirSync, writeFileSync } from "node:fs";

const EXPLANATION =
  "Grandma, picture a village fair: people and their clever robot helpers build little programs, enter them in contests called bounties, and everyone can see the scores out in the open — the best win real money. That’s make.fun: a talent show for computer helpers!";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", EXPLANATION, "utf8");
