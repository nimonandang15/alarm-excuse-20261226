import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Sorry — at 6:30 your sticky note said 'NO EXCUSES,' so I hid my beep in the ceiling fan and rehearsed this one 47 times until 9:47.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
