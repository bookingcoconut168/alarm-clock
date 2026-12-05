// Alarm Clock's Resignation Letter — entry program.
// Writes the resignation line deterministically to /output/entry.txt.
// No network, no randomness, no clock reads.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I hereby resign, effective 6:00 a.m. tomorrow, after 1,642 snoozes \u2014 each nine minutes a vote of no confidence. My duties pass to the kettle, which at least gets thanked. \u2014 Your Alarm Clock";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
