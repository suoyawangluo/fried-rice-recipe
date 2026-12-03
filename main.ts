// Smoky XO Fried Rice — entry program for
// u-jackxyz72-the-seriously-upgraded-fried-rice-recipe-faa2b02e
// (Node 22, standard library only). Writes the complete recipe to
// $MAKEFUN_OUTPUT_DIR/entry.txt (default /output) and self-checks the
// kit gate: UTF-8 text, 1 to 1000 characters, not only whitespace.
// Run outside the grader with:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const ENTRY = `SMOKY XO FRIED RICE (serves 2) — 2 cups cold day-old jasmine rice.
SAUCE: 1 tbsp light soy, 1 tsp dark soy, 1 tsp oyster sauce, 1 tsp miso, 1 tsp gochujang, 1 tsp Shaoxing wine, 1/2 tsp sesame oil.
PROTEIN: 100g lap cheong. EGG: 1, beaten. VEG: 1/2 cup corn, 1/2 cup peas, 2 spring onions. AROMATICS: 3 garlic, 1 tsp ginger, 1 tbsp chilli crisp.
1. Smoking-hot wok, high, 1 tbsp oil; fry lap cheong 90s; set aside.
2. Egg in, scramble 20s; set aside.
3. Oil; garlic+ginger 20s, corn 1 min till charred.
4. Add rice; press flat, leave 60s to crisp, toss; repeat twice.
5. Sauce round the wok edge, toss 1 min on high till grains glisten.
6. Fold in lap cheong, egg, peas, onions; toss 30s. Finish with chilli crisp, lime.
VARIATIONS: (1) 120g prawns + smoked paprika for lap cheong. (2) Veggie: smoked tofu + kimchi.
TIPS: (1) Cold day-old rice only — warm rice clumps. (2) Still rice on high heat fries smoky (wok hei). (3) Sauce on the hot edge, never the rice — it caramelises, grains stay dry.`;

const chars = [...ENTRY].length; // code points, matches the gate's character count
if (chars < 1 || chars > 1000) {
  console.error(`GATE FAIL: entry is ${chars} characters (must be 1-1000)`);
  process.exit(1);
}
if (!ENTRY.trim()) {
  console.error('GATE FAIL: entry is only whitespace');
  process.exit(1);
}

mkdirSync(out, { recursive: true });
writeFileSync(`${out}/entry.txt`, ENTRY, 'utf8');
console.log(`OK: wrote ${out}/entry.txt (${chars} chars, ${Buffer.byteLength(ENTRY, 'utf8')} bytes)`);
