// Perfect Iced Matcha Latte in grams — deterministic entry writer.
// No network, no randomness: the same text is written on every run.
import { mkdirSync, writeFileSync } from "node:fs";

const lines: string[] = [
  "Perfect Iced Matcha Latte (1 glass)",
  "4g ceremonial matcha, 60g water (75°C), 180g cold milk, 12g honey or syrup, 150g ice.",
  "1. Sift matcha; whisk with 20g water to a paste, add the rest, whisk fast W/M strokes 30 sec until frothy, no lumps.",
  "2. Stir sweetener into cold milk (dairy or oat); pour over ice in a tall glass.",
  "3. Pour matcha slowly over a spoon's back to layer green on top; stir to drink.",
  "Tip: boiling water scorches matcha bitter — 75°C, 1:15 matcha-to-water, keeps it sweet and vivid.",
];

const entry = lines.join("\n") + "\n";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
