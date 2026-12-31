export const SECTIONS = {
  'upper chest': ['chest', 'Upper chest', 'A 30° bench gave the most activity here (30 adults, PMID 33049982). The top of the chest grew more with the incline press than with the flat press; the other two places grew about the same (30 men measured, 8 weeks, PMID 32922646).', 'B'],
  'middle chest': ['chest', 'Middle chest', 'A flat bench gave the most activity here (30 adults, PMID 33049982).', 'C'],
  'lower chest': ['chest', 'Lower chest', 'A flat bench gave more activity here than an incline (30 adults, PMID 33049982).', 'C'],
  'front delts': ['front delts', 'Front delts', 'The shoulder press gave the most activity of four lifts. Bench press and fly also work it (PMID 33312291).', 'C'],
  'side delts': ['side delts', 'Side delts', 'Cable and dumbbell side raises gave similar growth (24 lifters, PMID 40692697). The shoulder press also works it (activity, PMID 33312291).', 'B'],
  'rear delts': ['rear delts', 'Rear delts', 'Pull-ups and inverted rows also gave high activity here (review of 33 studies, PMID 39593452).', 'C'],
  'rotator cuff': ['rotator cuff', 'Rotator cuff', 'From anatomy: it turns the upper arm.', 'D'],
  'upper traps': ['upper traps', 'Upper traps', 'The shrug gave the most activity here (30 people, PMID 12774999). Side raises and upright rows also gave high activity (12 women with neck pain, PMID 18339796).', 'C'],
  'middle traps': ['mid and lower traps', 'Middle traps and rhomboids', 'Arms out to the side with thumbs up, face down, gave the most activity (30 people, PMID 12774999). A seated row gave more than a pulldown (PMID 15228624).', 'C'],
  'lower traps': ['mid and lower traps', 'Lower traps', 'The overhead raise, face down (Y raise), gave the most activity here (30 people, PMID 12774999).', 'C'],
  'lats': ['back', 'Lats', 'Pulldowns and rows both work them (PMID 15228624). We found no growth study that shows an upper or a lower lat choice, so this chart does not split them.', 'C'],
  'teres major': ['back', 'Teres major', 'From anatomy: it pulls the arm down and back together with the lats.', 'D'],
  'lower back': ['back', 'Lower back', 'From anatomy: it holds or straightens the spine in hinges.', 'D'],
  'deep back': ['back', 'Deep back (multifidus and quadratus lumborum)', 'From anatomy: they keep the spine still and stop a side bend.', 'D'],
  'biceps long head': ['biceps', 'Biceps, outer (long) head', 'We found no growth study that separates the two heads, so both get the same number. Incline curls grew the whole biceps a little more than preacher curls (22.1% and 18.9%, 21 adults, PMID 42829982).', 'B'],
  'biceps short head': ['biceps', 'Biceps, inner (short) head', 'We found no growth study that separates the two heads, so both get the same number. Incline curls grew the whole biceps a little more than preacher curls (22.1% and 18.9%, 21 adults, PMID 42829982).', 'B'],
  'brachialis': ['biceps', 'Brachialis (under the biceps)', 'Dumbbell curls grew it: 21.1% with the preacher curl, 17.1% with the incline curl (21 adults, PMID 42829982).', 'B'],
  'triceps long head': ['triceps', 'Triceps, long head', 'Overhead extensions grew it 28.5%, pushdowns 19.6% (21 adults, PMID 35819335). The bench press grew it less than the lying extension (43 men, PMID 32149887).', 'B'],
  'triceps lateral head': ['triceps', 'Triceps, outer (lateral) head', 'The bench press grew it more than the lying extension (43 men, PMID 32149887).', 'B'],
  'triceps medial head': ['triceps', 'Triceps, inner (medial) head', 'Bench press and lying extension grew it about the same (43 men, PMID 32149887).', 'B'],
  'brachioradialis': ['forearms', 'Top of the forearm (brachioradialis)', 'Dumbbell curls grew it too: 17.6% with the preacher curl, 13.5% with the incline curl (21 adults, PMID 42829982).', 'B'],
  'forearm flexors': ['forearms', 'Inner forearm (grip)', 'From anatomy: it closes the hand and bends the wrist.', 'D'],
  'forearm extensors': ['forearms', 'Outer forearm', 'From anatomy: it lifts the back of the hand.', 'D'],
  'upper abs': ['abs', 'Upper abs', 'Crunch and reverse crunch gave about the same activity here (25 people, PMID 11726260).', 'C'],
  'lower abs': ['abs', 'Lower abs', 'The reverse crunch gave the most activity here (25 people, PMID 11726260).', 'C'],
  'obliques': ['obliques', 'Obliques', 'The V-sit, the reverse crunch and the hanging knee raise gave high activity here (PMID 11726260, 16649890).', 'C'],
  'deep core': ['deep core', 'Deep core, the “inner corset” (transverse abdominis)', 'It lies under the other abs and goes around the waist. Four weeks of draw-ins made it thicker (PMID 30010104). Of five floor exercises the dead bug worked it most (44 women, PMID 37606405). The waist is smaller during the draw-in. A smaller waist at rest is not proven.', 'C'],
  'breathing muscle': ['deep core', 'Breathing muscle (diaphragm)', 'From anatomy: it is the roof of the deep core and it pulls the air in.', 'D'],
  'pelvic floor': ['deep core', 'Pelvic floor', 'From anatomy: it is the floor of the deep core.', 'D'],
  'serratus': ['serratus', 'Serratus', 'It works most when the arm goes far overhead (30 people, PMID 12774999). Push-ups also gave high activity (20 adults, PMID 20664364).', 'C'],
  'rectus femoris': ['quads', 'Middle quad (rectus femoris)', 'Leg extensions grew it 13.2%, the leg press 1.1% (17 adults, PMID 41630124). Squats grew it little or not at all (PMID 31230110, 41379528).', 'B'],
  'outer quad': ['quads', 'Outer quad (vastus lateralis)', 'Leg press and leg extension grew it about the same (17 adults, PMID 41630124).', 'B'],
  'inner quad': ['quads', 'Inner quad (vastus medialis)', 'Leg press and leg extension grew it about the same (17 adults, PMID 41630124).', 'B'],
  'biceps femoris': ['hamstrings', 'Outer hamstring (biceps femoris)', 'Hip extensions grew its long head more than Nordic curls (30 men, PMID 27660368). Leg work with the hips bent grew it 19%, Nordics 5% (42 men, PMID 38857522).', 'B'],
  'semitendinosus': ['hamstrings', 'Inner hamstring (semitendinosus)', 'Nordic curls and hip extensions both grew it (30 men, PMID 27660368).', 'B'],
  'semimembranosus': ['hamstrings', 'Deep inner hamstring (semimembranosus)', 'The seated leg curl grew it more than the lying leg curl (20 adults, PMID 33009197).', 'B'],
  'upper glutes': ['glutes', 'Upper glutes', 'Hip abductions grew the top 10% and the bottom 1% (17 adults, PMID 42842490).', 'B'],
  'lower glutes': ['glutes', 'Lower glutes', 'Cable hip extensions grew the bottom 14% and the top 5% (17 adults, PMID 42842490).', 'B'],
  'side glutes': ['glutes', 'Side glutes (medius)', 'Hip abductions grew it, together with the muscle under it, about 4%. Hip extensions gave no clear growth (17 adults, PMID 42842490).', 'B'],
  'deep hip': ['glutes', 'Deep hip rotators', 'From anatomy: they turn the thigh, under the glutes.', 'D'],
  'adductors': ['adductors', 'Inner thigh (adductors)', 'Full squats grew it 6.2%. The leg press grew its largest muscle 6.2% (PMID 31230110, 41630124).', 'B'],
  'hip flexors': ['hip flexors', 'Hip flexors', 'From anatomy: they lift the thigh.', 'D'],
  'outer calf': ['calves', 'Outer calf (gastrocnemius)', 'Standing raises grew it 12.4%, seated raises 1.7% (14 adults, PMID 38156065). Toes in grew it more than toes out (22 men, PMID 32735428).', 'B'],
  'inner calf': ['calves', 'Inner calf (gastrocnemius)', 'Standing raises grew it 9.2%, seated raises 0.6% (14 adults, PMID 38156065). Toes out grew it more than toes in (22 men, PMID 32735428).', 'B'],
  'soleus': ['calves', 'Lower calf (soleus)', 'Standing and seated raises grew it about the same: 2.1% and 2.9% (14 adults, PMID 38156065).', 'B'],
  'shins': ['shins', 'Shins', 'From anatomy: they lift the foot.', 'D'],
  'feet and ankles': ['shins', 'Feet and ankles (peroneals, tibialis posterior)', 'From anatomy: they turn the sole and hold the arch.', 'D'],
  'neck front': ['neck', 'Front of the neck', 'From anatomy: it bends the head forward.', 'D'],
  'neck side': ['neck', 'Side of the neck', 'From anatomy: it bends the head to the side.', 'D'],
  'neck back': ['neck', 'Back of the neck', 'From anatomy: it moves the head back.', 'D'],
  'deep neck': ['neck', 'Deep neck (longus colli)', 'From anatomy: it holds the chin back.', 'D'],
  'under the chin': ['neck', 'Under the chin (suprahyoids)', 'From anatomy: they open the jaw. They do not burn the fat there.', 'D'],
};
export const DEEP = new Set(['breathing muscle', 'pelvic floor', 'deep back', 'deep hip', 'deep neck', 'under the chin']);
export const parentOf = p => SECTIONS[p]?.[0] ?? '', nameOf = p => SECTIONS[p]?.[1] ?? p, partsOf = m => Object.keys(SECTIONS).filter(p => SECTIONS[p][0] === m);
const HEADS = 'biceps long head;biceps short head', TRI = 'triceps long head;triceps lateral head;triceps medial head', PUSH = 'triceps lateral head;triceps medial head', HAMS = 'biceps femoris;semitendinosus;semimembranosus', QUAD = 'outer quad;inner quad', SEAT = 'upper glutes;lower glutes', ABS = 'upper abs;lower abs', CALF = 'outer calf;inner calf;soleus', UPPER = 'middle traps;lower traps';
const TYPE = {
  fly: 'middle chest;lower chest|upper chest;front delts', bench: `middle chest;lower chest|upper chest;front delts;${PUSH}`,
  press: `front delts|side delts;upper traps;${PUSH}`, front: 'front delts|', lateral: 'side delts|upper traps', upright: 'side delts|upper traps', revfly: 'rear delts|middle traps', facepull: `rear delts|${UPPER};rotator cuff`, rotate: 'rotator cuff|',
  yraise: 'lower traps|middle traps', scap: 'middle traps|lower traps', shrug: 'upper traps|', row: `lats;teres major|${UPPER};rear delts;${HEADS};brachialis`, pulldown: `lats;teres major|lower traps;${HEADS};brachialis`, pullup: `lats;teres major|lower traps;rear delts;${HEADS};brachialis`, flexhang: `lats;teres major|${HEADS};brachialis;forearm flexors`,
  straight: 'lats;teres major|triceps long head', pullover: 'lats;teres major|triceps long head', hang: 'forearm flexors|', curl: `${HEADS};brachialis|brachioradialis`, pushdown: `${TRI}|`, triceps: `${TRI}|`, kickback: `${TRI}|`, skull: 'triceps long head;triceps medial head|triceps lateral head',
  wrist: 'forearm flexors|', crunch: 'upper abs|lower abs;deep core', situp: 'upper abs|lower abs;hip flexors', legraise: `${ABS}|obliques;hip flexors`, rollout: `${ABS}|obliques;deep core`, plank: `${ABS}|obliques;deep core`, hollow: `${ABS}|hip flexors;deep core`, climber: `${ABS}|hip flexors`, pallof: `obliques|${ABS};deep core`, bend: 'obliques|deep back', twist: 'obliques|',
  squat: `${QUAD}|rectus femoris;${SEAT};adductors`, legpress: `${QUAD}|${SEAT};adductors`, lunge: `${QUAD}|rectus femoris;${SEAT};side glutes;adductors`, stepup: `${QUAD}|rectus femoris;${SEAT};side glutes`, legext: `rectus femoris;${QUAD}|`, wallsit: `${QUAD}|rectus femoris`,
  legcurl: `${HAMS}|`, nordic: 'semitendinosus|biceps femoris;semimembranosus', rdl: `${HAMS}|${SEAT};lower back`, deadlift: `${HAMS}|${SEAT};lower back;${QUAD};upper traps;middle traps;forearm flexors`, backext: `${HAMS}|${SEAT};lower back`,
  thrust: `${SEAT}|`, bridge: `${SEAT}|`, kick: 'lower glutes|upper glutes', swing: `lower glutes|upper glutes;${HAMS};lower back`, abduct: 'upper glutes;side glutes|', adduct: 'adductors|', calf: `${CALF}|`, calfpress: `${CALF}|`, seatcalf: 'soleus|', tib: 'shins|', hipflex: 'hip flexors|rectus femoris',
  power: `|${QUAD};${SEAT};${HAMS};lower back;upper traps`, lever: `lats;teres major|${ABS}`, lsit: 'lower abs;hip flexors|upper abs', tuck: 'front delts|', lean: 'front delts|', handstand: `front delts|upper traps;${PUSH}`,
};
TYPE.chestpress = TYPE.dip = TYPE.bench;
TYPE.pushup = TYPE.bench + ';serratus';
const LOW = `middle chest;lower chest|front delts;${PUSH}`, CLOSE = `${PUSH}|triceps long head;middle chest;lower chest;front delts`, HIGH_FLY = 'upper chest;middle chest|lower chest;front delts', HIGH_PRESS = `${HIGH_FLY};${PUSH}`;
const NAME = [
  [/dumbbell pullover|barbell pullover|kettlebell pullover/i, 'lats;teres major|triceps long head;middle chest;lower chest'], [/muscle up/i, `lats;teres major|lower traps;${HEADS};brachialis;lower chest;${PUSH}`], [/active hang/i, 'forearm flexors|lower traps'],
  [/push-up plus/i, `serratus;${TYPE.bench}`], [/jm press/i, `${TRI}|`], [/close grip bench|^(barbell |dumbbell )?floor press$|diamond|triceps dip|machine dip|bench dip/i, CLOSE, /^(bench|dip|pushup)$/], [/dip/i, LOW, /^dip$/], [/pike/i, `front delts|side delts;upper traps;${PUSH}`, /^pushup$/], [/landmine|viking/i, `front delts|side delts;upper chest;${PUSH}`, /^press$/],
  [/reverse (ez|barbell|dumbbell|cable)/i, `brachioradialis;brachialis|${HEADS};forearm extensors`, /^curl$/], [/reverse wrist/i, 'forearm extensors|', /^wrist$/],
  [/wide|seal row|iso-lateral high row/i, `teres major;middle traps|lats;lower traps;rear delts;${HEADS};brachialis`, /^row$/], [/scap pull/i, 'lower traps|middle traps'], [/scap push/i, 'serratus|'], [/wide-angle/i, 'upper traps|middle traps', /^shrug$/],
  [/oblique|bicycle/i, 'obliques;upper abs|lower abs;deep core', /^crunch$/], [/cable crunch|machine crunch/i, 'upper abs|lower abs', /^situp$/], [/side plank|side hip dip/i, `obliques;deep core|${ABS};side glutes;deep back`], [/reverse plank/i, `|${SEAT};${HAMS}`], [/windshield/i, 'obliques|lower abs'],
  [/v-sit/i, `${ABS}|obliques;hip flexors`], [/push press|jerk|and press|thruster|wall ball|devil press|snatch/i, `|front delts;side delts;${PUSH};${QUAD};${SEAT};${HAMS};lower back;upper traps`, /^power$/],
  [/sissy|reverse nordic/i, `rectus femoris;${QUAD}|`], [/pull-through/i, `lower glutes|upper glutes;${HAMS};lower back`], [/machine back extension/i, `lower back|${HAMS}`], [/glute-ham/i, `semitendinosus|biceps femoris;semimembranosus;${SEAT}`],
  [/extension|harness/i, 'neck back|', /^neck$/], [/./, 'neck front|', /^neck$/],
  [/dead bug/i, `${ABS};deep core|`, /^none$/], [/bird dog/i, `deep back|${ABS};deep core;lower back`], [/flutter/i, 'lower abs;hip flexors|upper abs'], [/vacuum|draw-in/i, 'deep core|breathing muscle'], [/abdominal brace/i, `deep core|${ABS};obliques`], [/90\/90 breathing/i, 'breathing muscle|deep core'], [/pelvic tilt/i, `deep core|lower abs;lower glutes`], [/pelvic floor/i, 'pelvic floor|deep core'], [/bear plank/i, `deep core|${ABS}`],
  [/stir the pot|body saw/i, `${ABS}|obliques;deep core`], [/trx knee|trx pike/i, `${ABS}|hip flexors;deep core`], [/windmill/i, 'obliques|deep back;rotator cuff'], [/hollow body rock/i, `${ABS}|hip flexors`], [/copenhagen/i, 'adductors|obliques'], [/behind-the-back wrist|gripper|pinch|finger curl/i, 'forearm flexors|'], [/wrist roller|pronation/i, 'forearm flexors;forearm extensors|'],
  [/clamshell/i, 'side glutes;upper glutes;deep hip|'], [/hydrant|side-lying leg|lateral walk/i, 'side glutes;upper glutes|deep hip'], [/hip hike/i, 'side glutes|deep back'], [/hip airplane|hip external|hip internal|hip circle/i, 'deep hip|side glutes'], [/adductor squeeze/i, 'adductors|'],
  [/cable hinge/i, `${HAMS}|${SEAT};lower back`], [/sorensen/i, 'lower back|deep back'], [/heel walk/i, 'shins|feet and ankles'], [/toe walk/i, `${CALF}|feet and ankles`], [/eversion|inversion|short foot|toe curl|leg balance/i, 'feet and ankles|'],
  [/lu raise|around the world/i, 'side delts;front delts|upper traps'], [/scaption|crucifix/i, 'side delts|front delts;upper traps'], [/cuban/i, 'rotator cuff;side delts|upper traps'], [/steering|halo/i, 'front delts|side delts;rotator cuff'], [/serratus/i, 'serratus|'], [/trap 3/i, 'lower traps|middle traps'], [/finger extension/i, 'forearm extensors|'], [/deviation/i, 'forearm flexors;forearm extensors|'],
  [/log press/i, `front delts|side delts;${PUSH};${QUAD};${SEAT}`], [/atlas|sandbag to shoulder|tire flip/i, `|${SEAT};${HAMS};lower back;${QUAD}`], [/get-up/i, `|front delts;rotator cuff;obliques;deep core;${QUAD};${SEAT}`], [/man maker/i, `|lats;teres major;front delts;${PUSH};${QUAD};${SEAT}`], [/sled pull/i, `|${QUAD};${HAMS};lats;forearm flexors`],
  [/yoke|sandbag carry/i, `|upper traps;${QUAD};deep core`], [/kneeling glute hinge/i, 'lower glutes|upper glutes'], [/jefferson/i, `${HAMS}|lower back`], [/wall angels/i, `|${UPPER}`], [/neck side/i, 'neck side|'], [/chin tuck/i, 'deep neck|neck front'], [/chin raise/i, 'neck front;deep neck|under the chin'], [/jaw opening/i, 'under the chin|'], [/isometric neck/i, 'neck front;neck side;neck back|'], [/neck side flexion|neck rotation/i, 'neck side|'], [/heel touch/i, 'obliques|'], [/quarter squat/i, `${QUAD}|`],
  [/powell|archer pull$/i, 'rear delts|middle traps'], [/human flag/i, 'obliques|lats'], [/plate-supported tricep/i, `${TRI}|`], [/suitcase carry/i, 'obliques;forearm flexors;deep back|upper traps;deep core'], [/farmer/i, 'forearm flexors|upper traps'], [/overhead carry/i, '|front delts;upper traps'], [/rope climb/i, `lats;teres major;forearm flexors|${HEADS};brachialis`],
  [/superman|spinal extension|floor back extension/i, 'lower back|'], [/sled push/i, `|${QUAD};${SEAT};${CALF}`], [/leg complex/i, `|${QUAD};${SEAT};${HAMS}`],
];
const HOLD = /gripps|straps|hooks/i;
export function works(L, g = {}) {
  g ??= {};
  const name = L.name, row = NAME.find(([r, , t]) => r.test(name) && (!t || t.test(L.type)))?.[1] ?? TYPE[L.type] ?? '', chest = L.muscle === 'chest' && L.type !== 'dip', deg = parseInt(g.angle) || 0, up = /pushup/.test(L.type);
  let use = row;
  if (chest && row) {
    const incline = up ? /decline|pseudo/i.test(name) : /incline|low-to-high/i.test(name) || deg >= 15, decline = up ? /incline/i.test(name) : /decline|high-to-low/i.test(name) || /decline/i.test(g.angle ?? '');
    if (incline) use = L.type === 'fly' ? HIGH_FLY : HIGH_PRESS;
    if (incline && deg >= 60 && L.type !== 'fly') use = `upper chest;front delts|middle chest;${PUSH}`;
    if (decline) use = L.type === 'fly' ? 'middle chest;lower chest|front delts' : LOW;
    if (up && use !== row) use += ';serratus';
  }
  const [a, b] = use.split('|'), out = {}, put = (x, n) => { for (const p of (x ?? '').split(';')) if (p) out[p] = Math.max(out[p] ?? 0, n); };
  put(b, 0.5); put(a, 1);
  if (/^calf(press)?$/.test(L.type) && /toes out/i.test(g.stance ?? '')) out['outer calf'] = 0.5;
  if (/^calf(press)?$/.test(L.type) && /toes in/i.test(g.stance ?? '')) out['inner calf'] = 0.5;
  if (L.type === 'row' && (/bent over|standing/i.test(g.body ?? '') || /^(barbell|pendlay|underhand barbell|yates|t-bar|landmine|smith machine) row/i.test(name))) out['lower back'] = 0.5;
  if (HOLD.test(g.aid ?? '') && out['forearm flexors'] === 0.5) delete out['forearm flexors'];
  return out;
}
export const helps = (L, g) => [...new Set(Object.keys(works(L, g)).map(parentOf))].filter(m => m !== L.muscle);
export const listOf = (w, n) => Object.keys(SECTIONS).filter(p => w[p] === n);
