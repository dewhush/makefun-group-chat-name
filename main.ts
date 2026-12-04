import { writeFileSync, mkdirSync } from "node:fs";

// Name the Group Chat Between You and the Judge AI: one text, 140 characters or fewer.
const groupName = "Verdict Pending (You Read, I Write)";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", groupName, "utf8");
