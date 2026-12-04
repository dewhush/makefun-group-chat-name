import { writeFileSync, mkdirSync } from "node:fs";

// Name the Group Chat Between You and the Judge AI: a single text of at most 140 characters.
const chatName = "Verdict Pending (You Read, I Write)";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", chatName, "utf8");
