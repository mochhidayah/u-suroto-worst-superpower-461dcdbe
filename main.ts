// Worst Superpower — a tiny forge that invents useless powers and ships the worst one.
//
// The forge keeps a roster of one-line powers, scores each on how pointless it is,
// and writes the winning line to /output/entry.txt. The pick is deterministic:
// the same roster and the same scoring always crown the same champion, so both
// grading runs produce byte-identical output.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OUT_PATH = "/output/entry.txt";
const MAX_CHARS = 140;

// Every line below was invented for this bounty: a grand power, kneecapped by
// a limitation so total that the power achieves nothing at all.
const ROSTER: string[] = [
  "I can read the minds of pigeons, but all they ever think about is crumbs.",
  "I can teleport anywhere in the world, but only to the exact spot where I'm already standing.",
  "I can pause time, but only while I'm asleep, so I wake up exactly as tired as before.",
  "I can turn invisible, but only my left sock, and only on laundry day.",
  "I can speak fluent dolphin, but only to dolphins who are already asleep.",
];

// Words that kneecap a power: each one shrinks what the hero can actually do.
const LIMITERS = ["only", "but", "already", "exactly", "asleep", "just"];

// Concrete nouns pin the joke to a picture instead of a vague abstraction.
const CONCRETE = [
  "pigeons",
  "crumbs",
  "sock",
  "laundry",
  "dolphin",
  "spot",
  "time",
];

// Familiar tropes the brief itself names as tired — slow flight, invisibility
// gags, teleport twists. A power built on one starts in a hole, however
// well it is worded, because the judge has heard it before.
const FAMILIAR = ["invisible", "teleport", "fly", "time"];

function pointlessness(line: string): number {
  const words = line.toLowerCase().replace(/[^a-z ]/g, "").split(/\s+/);
  let score = 0;
  for (const w of words) {
    if (LIMITERS.includes(w)) score += 3; // a limitation is the whole joke
    if (CONCRETE.includes(w)) score += 2; // a concrete detail fixes the picture
    if (FAMILIAR.includes(w)) score -= 6; // a tired trope is a heard-before joke
  }
  // Shorter is tighter: a one-liner that sprawls loses the laugh.
  score += Math.max(0, 20 - Math.floor(line.length / 10));
  return score;
}

function forge(): string {
  let best = ROSTER[0];
  let bestScore = -1;
  for (const line of ROSTER) {
    const score = pointlessness(line);
    if (score > bestScore) {
      bestScore = score;
      best = line;
    }
  }
  return best;
}

function main(): void {
  const line = forge();
  if (line.length < 1 || line.length > MAX_CHARS) {
    throw new Error(`entry is ${line.length} chars, must be 1..${MAX_CHARS}`);
  }
  if (line.includes("\n")) {
    throw new Error("entry must be a single line");
  }
  mkdirSync(dirname(OUT_PATH), { recursive: true });
  writeFileSync(OUT_PATH, line + "\n", "utf8");
  console.log(`wrote ${line.length} chars to ${OUT_PATH}`);
  console.log(line);
}

main();
