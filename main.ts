import { mkdirSync, writeFileSync } from "node:fs";

const story =
  "Mara kept her father's last voicemail for six years, replaying it every birthday, until tonight, when she pressed delete — and the silence, for the first time, sounded like his blessing.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", story, "utf8");
