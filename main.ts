import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "I muted for one sneeze, unmuted just to say 'sounds good,' and left the call owning Friday's deadline.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
