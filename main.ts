import { mkdirSync, writeFileSync } from "node:fs";

const finalSentence =
  "Bloom the packet seasoning in hot scallion oil, emulsify with egg yolk and starchy noodle water, then toss springy noodles off heat with vinegar until glossy and fragrant.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", finalSentence + "\n");
console.log(finalSentence);
