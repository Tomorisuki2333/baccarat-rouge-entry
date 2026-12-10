// Baccarat Rouge 540: one short DIY recipe recreating the scent at home
// from its public notes, inside the 1000-character cap, written to
// /output/entry.txt. An original inspired-by formula, not the commercial
// one: saffron and jasmine on top, amberwood and ambergris in the heart,
// fir balsam, cedar, sugar cane, ambroxan and oakmoss in the base.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const recipe = `Baccarat Rouge 540 at home (inspired-by, not the commercial formula).
Materials: perfumer's alcohol, saffron oil or tincture, jasmine absolute, amberwood (or a woody amber accord), ambergris tincture or ambroxan, fir balsam absolute, cedarwood oil, ethyl maltol (the sugar-cane sweetness), oakmoss absolute, dark glass bottle. Small vials from perfumery suppliers are plenty; a little goes far.
Blend in drops: ethyl maltol 18 (dissolve in warm alcohol first), ambroxan 22, amberwood 16, cedar 8, fir balsam 6, oakmoss 4, jasmine 10, saffron 6. Add heaviest first, saffron and jasmine last; swirl, rest 48 hours.
Dilute to about 18% concentrate: for 90 drops of blend, add roughly 10 ml alcohol. Macerate sealed in the dark 4 weeks, shaking weekly; the saffron settles and the amber turns glassy.
Wear: one or two sprays, never rubbed; it blooms for hours and clings to fabric. Safety: patch-test first, keep away from eyes and broken skin, flammable until dry, oakmoss can sensitize some skin.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), recipe + '\n');
console.log(join(outDir, 'entry.txt'));
