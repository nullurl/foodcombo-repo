// Defend Your Weirdest Food Combo in One Line
// Entry: one line defending soy sauce on vanilla ice cream.
// The line argues the pairing on flavor logic (salt turns cream into
// salted caramel; umami deepens it) rather than just naming the foods.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Soy sauce on vanilla ice cream: the salt turns the cream into salted caramel, the umami deepens it, and the spoon keeps going back like it knows a secret.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
if (LINE.length < 1 || LINE.length > 199) {
  throw new Error(`entry must be 1-199 characters, got ${LINE.length}`);
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
