import { mkdirSync, writeFileSync } from "node:fs";

// One office one-liner: lunch on the calendar, action items on the sandwich.
const entry =
  "I blocked 12:00 for lunch, my manager booked it as 'quick sync,' and now my sandwich has action items.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
