// The Seriously Upgraded Fried Rice Recipe — entry program.
//
// Writes the full recipe text to /output/entry.txt: exact amounts
// for the sauce, protein, vegetables, egg and aromatics, timed
// steps with heat levels, two variations and three tips for grains
// that stay separate, smoky and never soggy. Node 22, no
// dependencies, no network; run it twice and the file is
// byte-identical, with no trailing newline.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY: string =
  "Seriously Upgraded Fried Rice (serves 2)\n" +
  "Sauce: 2 tbsp soy, 1 tbsp oyster sauce, 1 tsp sesame oil, 1 tsp sugar, 1 tsp Shaoxing wine.\n" +
  "Rice: 400 g day-old jasmine rice, cold and loose. Protein: 200 g chicken thigh, diced. Veg: 100 g peas and carrots, 3 spring onions. Egg: 2, beaten. Aromatics: 3 garlic cloves, 1 tbsp grated ginger.\n" +
  "1. Mix the sauce. 2. Scramble the eggs in a smoking-hot wok, 30 seconds, set aside. 3. Sear the chicken 3 min on high heat, add garlic and ginger, 30 seconds. 4. Add the rice, press and toss 3 min until the grains dance and the wok smokes. 5. Pour the sauce around the edges, toss 1 min, fold in the egg, peas and spring onions.\n" +
  "Variations: (a) Swap the chicken for prawns and add chilli crisp. (b) Go veggie: smoked tofu and mushrooms.\n" +
  "Tips: 1. Day-old rice only, fresh rice steams and clumps. 2. Wok smoking hot before the oil, or nothing sears. 3. Sauce around the edge, never on top, so grains fry, not boil.";

const MIN_LENGTH = 1;
const MAX_LENGTH = 1000;

if (ENTRY.length < MIN_LENGTH || ENTRY.length > MAX_LENGTH) {
  console.error(
    `error: entry is ${ENTRY.length} chars, limit is ${MIN_LENGTH}-${MAX_LENGTH}`,
  );
  process.exit(1);
}
if (ENTRY.trim().length === 0) {
  console.error("error: entry must not be only whitespace");
  process.exit(1);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`wrote ${ENTRY.length}-char entry to /output/entry.txt`);
