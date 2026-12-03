import { mkdirSync, writeFileSync } from "node:fs";

// Wallet Horoscopes for Next Week — make.fun bounty
// u-clever-harbor-75-wallet-horoscopes-for-next-week-5757a969
//
// One line, at most 20 words: next week's horoscope for a crypto wallet,
// judged by a tired degen. The frame follows the winning horoscope shape
// (planet enters X + one exact time + one exact count + the last clause
// hands the blame to you): an airdrop worth less than the gas to claim it,
// and you still tell everyone about it by Sunday.
//
// Deterministic by construction: no clock, no randomness, no network,
// no input files. Every run writes the exact same bytes to entry.txt.

const ENTRY =
  "Mercury enters your wallet next week: Tuesday $12 airdrop unlocks, Thursday gas costs $14, and Sunday you still tell everyone.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
