// Baccarat Rouge 540 home recipe — writes the entry text to /output/entry.txt.
// Node 22, standard library only. Local check: MAKEFUN_OUTPUT_DIR=out node main.ts
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const entry = `BR540-inspired home blend (original, from the public notes; makes 10 ml at ~20%)
Materials (perfumer-supply sites sell all): ambroxan crystals, amberwood/woody-amber aromachemical, saffron absolute 10% dilution, jasmine absolute 10%, fir balsam absolute, Virginia cedarwood oil, ethyl maltol (sugar-cane sweetness), oakmoss absolute 10%, perfumer's alcohol.
Concentrate, by weight into a glass vial: ambroxan 1.2 g dissolved in 4 ml warm alcohol first (it is the mineral-amber spine; undissolved crystals never catch up), amberwood 0.5 ml, saffron 10% 0.3 ml, jasmine 10% 0.4 ml, fir balsam 0.25 ml, cedarwood 0.3 ml, ethyl maltol 0.15 g pre-dissolved in 1 ml alcohol, oakmoss 10% 0.1 ml. Order matters: woods and ambroxan first, florals last, so the saffron-jasmine sparkle stays on top instead of cooking into the base.
Top up to 10 ml with alcohol, cap, shake. Macerate 3 weeks dark and cool, shaking every few days; the cotton-candy/mineral glow only appears in week two. If too sweet, add 2 drops cedar; too thin, 0.1 g ambroxan.
Wear: 2 sprays max, chest and one wrist, never rub. Patch-test first (oakmoss is a sensitiser), keep off broken skin, store away from light; it keeps a year and deepens.`;

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), entry + '\n');
console.log('entry.txt written:', [...entry].length, 'chars (cap 1000)');
