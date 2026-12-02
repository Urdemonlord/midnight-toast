import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Midnight Soy-Honey Butter Toast: one slice, four pantry ingredients.
// Twist: soy sauce turns honey butter into a salty-sweet lacquer that
// caramelises at the edges; sesame seeds stick while it is still hot.
const entry = `Midnight Soy-Honey Butter Toast

One thick slice of white bread. Butter, honey, soy sauce, sesame seeds.

Mash 1 tablespoon soft butter with 1 teaspoon honey and 1/2 teaspoon soy sauce until glossy. Spread it edge to edge, thick. Toast in a dry pan over medium heat, buttered side down, 2 minutes, until the edges turn dark gold and smell like caramel. Flip, 1 minute more. Shower with sesame seeds while it is still hot, so they stick and crackle in the lacquer. Cut on the diagonal. Salty, sweet, buttery, with a sesame crunch, eaten standing up at the kitchen counter at midnight.`;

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
