// Baccarat Rouge 540 home recipe — writes the entry text to /output/entry.txt.
// Node 22, standard library only. Local check: MAKEFUN_OUTPUT_DIR=out node main.ts
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const entry = `BR540-inspired home blend (original, from the public notes; 10 ml at ~20%)
Buy from perfumer-supply sites: ambroxan crystals, amberwood aromachemical, saffron absolute 10%, jasmine absolute 10%, fir balsam, Virginia cedarwood, ethyl maltol, oakmoss 10%, perfumer's alcohol.
Into a glass vial, in this order: ambroxan 1.2 g dissolved in 4 ml warm alcohol first (the mineral-amber spine; undissolved crystals never catch up), amberwood 0.5 ml, fir balsam 0.25 ml, cedarwood 0.3 ml, ethyl maltol 0.15 g pre-dissolved in 1 ml alcohol, oakmoss 0.1 ml, then saffron 0.3 ml and jasmine 0.4 ml last so their sparkle stays on top.
Top to 10 ml with alcohol, shake, macerate 3 weeks dark and cool, shaking every few days; the cotton-candy glow arrives in week two. Too sweet: +2 drops cedar. Too thin: +0.1 g ambroxan.
Wear 2 sprays max, chest and wrist, never rub. Patch-test first (oakmoss sensitises), store from light; keeps a year, deepening.`;

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), entry + '\n');
console.log('entry.txt written:', [...entry].length, 'chars (cap 1000)');
