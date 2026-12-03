import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Midnight Brown-Butter Miso-Honey Toast: one slice, four pantry ingredients.
// Twist: the butter is browned first (nutty, toasted-hazelnut aroma) and
// white miso replaces soy sauce, so the honey butter becomes a deeper,
// rounder salty-sweet lacquer; sesame seeds stick while it is still hot.
// Browning guard: stop the moment the butter foams amber, that cue keeps a
// first-timer from burning it; white miso (not yellow or red) keeps the
// lacquer sweet instead of salty.
const entry = `Midnight Brown-Butter Miso-Honey Toast

One thick slice of white bread. Butter, white miso, honey, sesame seeds.

Brown 1 tablespoon butter in a dry pan over medium heat till it foams amber and smells of toasted hazelnuts. Stir in 1 teaspoon white miso and 1 teaspoon honey till glossy. Spread it edge to edge, thick. Toast buttered side down 2 minutes, until the edges turn dark gold and smell of caramel. Flip, 1 minute more. Shower with sesame seeds while hot so they stick and crackle in the lacquer. Cut diagonally. Nutty, salty-sweet, buttery, with a sesame crunch, eaten standing at midnight.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Gate (RULES.txt): /output/entry.txt must be UTF-8 text of 1 to 600
// characters, not only white space.
const n = [...entry].length;
if (n < 1 || n > 600) {
  console.error(`entry must be 1-600 characters, got ${n}`);
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
