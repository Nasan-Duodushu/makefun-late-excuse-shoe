// Funniest one-line excuse for being late — a hostage negotiation.
import { mkdirSync, writeFileSync } from "node:fs";

type Negotiation = { hostage: string; hidingPlace: string; ransom: string; minutes: number };

const deal: Negotiation = {
  hostage: "my left shoe",
  hidingPlace: "the rice cooker",
  ransom: "a banana",
  minutes: 11,
};

// Encode explicitly so the written bytes are plain UTF-8.
const encoder = new TextEncoder();
const line =
  `I was on time until my neighbour's toddler hid ${deal.hostage} in ${deal.hidingPlace}; ` +
  `negotiating its release cost me ${deal.ransom} and ${deal.minutes} minutes.`;

if (line.includes("\n") || line.length < 1 || line.length > 200) {
  throw new Error(`out of gate: ${line.length} chars`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", encoder.encode(line + "\n"));
console.log(line);
