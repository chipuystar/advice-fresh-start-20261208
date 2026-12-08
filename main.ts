import { mkdirSync, writeFileSync } from "node:fs";

// One line of advice for someone starting over: say it out loud to
// one trusted person today, and give them a reason to follow up
// tomorrow — a fresh start sticks when someone else knows about it.
const line =
  "Today, tell one trusted friend what you're starting, and ask them to check on you tomorrow.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
