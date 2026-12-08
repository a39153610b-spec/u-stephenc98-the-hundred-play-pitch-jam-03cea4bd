import { mkdirSync, writeFileSync } from "node:fs";

// A four-line replayable game pitch, written as plain text to
// /output/entry.txt: Name, Hook, Core loop, Why replay.
// The four lines are joined with single newlines and no trailing newline,
// so the file holds exactly the pitch and nothing else.
const ENTRY = [
  "Name: Mop Quest",
  "Hook: A cozy roguelike where you play the dungeon janitor, and every monster you mop up drops a better mop.",
  "Core loop: In the first 30 seconds you mop a slime, it drops a sponge-sword, and you choose whether to polish the floor or chase the boss's muddy footprints.",
  "Why replay: Every run reshuffles the dungeon's stains, the mop upgrades, and the boss — a mud elemental with a grudge and excellent boots.",
].join("\n");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
