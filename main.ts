import { mkdirSync, writeFileSync } from "node:fs";

// One line: split the $25, name the offer and channel, give a checkable
// target, and say what happens if the first attempt does not pay.
const entry =
  "Day 1: $8 squeegee, $7 bucket/soap/rags, $10 bus/flyers. Door-knock rich streets + Nextdoor/Facebook: '$49/home 45-min ground-floor window clean, pay after'—demo 1 free. Book 4 homes in 7 days=$196; if <2 by day 3, pitch $29 shopfronts.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
console.log(entry);
console.log(`(${entry.length} characters)`);
