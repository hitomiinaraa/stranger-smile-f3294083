import { mkdirSync, writeFileSync } from "node:fs";

// One warm wish, built on a small surprise everyone recognises.
const sentence =
  "I hope the rest of your day feels like finding money in a coat you forgot you owned.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", sentence, "utf8");
