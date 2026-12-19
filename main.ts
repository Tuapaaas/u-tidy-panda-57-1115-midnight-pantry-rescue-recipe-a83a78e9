import { mkdirSync, writeFileSync } from "node:fs";

const card = `Chili-Crisp Peanut Tuna Noodles
Serves 1 | 8 min | one pot + bowl
Ingredients: 85g instant noodles (no sachet) or spaghetti; 80g canned tuna, drained; 60g frozen peas; 2 Tbsp peanut butter; 1 Tbsp soy sauce; 2 tsp vinegar or lemon juice; 1 tsp sugar; 1 Tbsp chili crisp (or 1 tsp flakes + 2 tsp oil); pinch salt.
1. Whisk peanut butter, soy, vinegar, sugar, chili crisp in serving bowl; it will be stiff.
2. Boil 750ml water on high. Cook noodles 3 min (spaghetti: packet time -1 min); add peas for last 60 sec.
3. Scoop out 120ml noodle water, then drain noodles+peas.
4. Whisk water into sauce 1 Tbsp at a time, 4-6 Tbsp total, until glossy like thin cream.
5. Toss hot noodles+peas in sauce 30 sec. Fold tuna in last, 4-5 turns only, keeping chunks whole; salt only if flat.
Pro tip: Sauce looks split until spoon 3 of starchy water - keep whisking, don't add peanut butter; the starch makes it silky/clingy, not oily.`;

const count = [...card].length;
if (count < 600 || count > 950) {
  throw new Error(`Recipe card must be 600-950 characters, got ${count}`);
}
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", card, "utf8");
console.log(`Wrote ${count} characters to /output/entry.txt`);
