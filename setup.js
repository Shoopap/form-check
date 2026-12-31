import { BIG } from './logic.js';
const HIGH = [['Lowest setting'], ['Knee', 0.285], ['Hand, arm hanging', 0.455], ['Elbow', 0.63], ['Lower chest', 0.665], ['Shoulder', 0.818], ['Chin', 0.848], ['Highest setting']];
export const heights = inches => HIGH.map(([n, k]) => k ? `${n}, about ${Math.round(k * inches)} in` : n);

const KITS = [[/bodyweight|pistol|shrimp|sprint|acceleration|crawl/i, 'Body weight'], [/\bband(ed)?\b/i, 'Band'], [/smith/i, 'Smith machine'], [/cable|pulldown|pushdown|pallof|woodchopper|face pull|rope|bayesian/i, 'Cable'], [/dumbbell|arnold|goblet|hammer curl|gorilla|renegade|kroc|zottman|concentration|spider|tate/i, 'Dumbbells'], [/kettlebell|\bkb\b/i, 'Kettlebell'],
  [/ez bar/i, 'EZ bar'], [/trap bar/i, 'Trap bar'], [/landmine|t-bar|meadows/i, 'Landmine or T-bar'], [/machine|iso-lateral|leg press|hack|pendulum|belt squat|leg extension|leg curl|calf press|captain|ab coaster|ghd|viking/i, 'Machine'], [/plate/i, 'Plate'], [/barbell|pendlay|yates|bench press|spoto|larsen|z press|front squat|high bar|low bar|safety bar|zercher|deadlift|good morning|rack pull|block pull|french|jm press/i, 'Barbell'], [/\b(trx|ring)\b/i, 'Rings or straps']];
const BODY = new Set(['pushup', 'pullup', 'dip', 'nordic', 'legraise', 'rollout', 'climber', 'updown', 'plank', 'hollow', 'lsit', 'tuck', 'lever', 'flexhang', 'hang', 'bridge', 'handstand', 'lean', 'wallsit', 'jump', 'scap']);
export const kitOf = L => /hack squat/i.test(L.name) && /barbell/i.test(L.name) ? 'Barbell' : KITS.find(([r]) => r.test(L.name))?.[1] ?? (BODY.has(L.type) ? 'Body weight' : '');

const s = x => x.split(';'), HANDS = 'Palms down;Palms up;Palms facing each other;Angled;Turning during the rep', PULL = 'Palms away;Palms toward you;Palms facing each other;Angled';
const HANDLE = {
  curl: 'D-handle;Straight bar;EZ bar;Rope;Wrist cuff;Ball stop, no handle', pushdown: 'Rope;Long rope or two ropes;Straight bar;V-bar;EZ bar;D-handle;Wrist cuff;Ball stop, no handle', triceps: 'Rope;Long rope or two ropes;EZ bar;Straight bar;D-handle;Wrist cuff;Ball stop, no handle', skull: 'Rope;EZ bar;Straight bar;D-handle', kickback: 'D-handle;Wrist cuff;Ball stop, no handle',
  lateral: 'Wrist cuff;Cuff below the elbow;D-handle;Cuff and loose handle;Ball stop, no handle', front: 'Rope;Straight bar;D-handle;Wrist cuff', upright: 'Rope;Straight bar;EZ bar;D-handles', revfly: 'Wrist cuff;D-handle;Ball stop, no handle;Rope', facepull: 'Rope;Long rope or two ropes;D-handles;Straight bar', yraise: 'Wrist cuff;D-handle;Rope', rotate: 'D-handle;Wrist cuff', press: 'D-handles;Straight bar',
  fly: 'D-handles;Wrist cuffs', chestpress: 'D-handles;Straight bar;Wrist cuffs', pulldown: 'Wide lat bar;Straight bar;Neutral wide bar;V-handle, close;MAG or shaped grip;D-handle;D-handles, two;Rope;Soft strap handle;Lat saw', row: 'V-handle, close;D-handles, two;D-handle;Wide lat bar;Straight bar;Neutral wide bar;MAG or shaped grip;Rope;Soft strap handle', straight: 'Straight bar;Rope;Long rope or two ropes;EZ bar;D-handle;Wide lat bar',
  pullover: 'Rope;Straight bar', shrug: 'Straight bar;D-handles;Wrist cuffs', scap: 'D-handles, two;V-handle, close;Straight bar;Wide lat bar', rdl: 'Straight bar;Rope;D-handles', kick: 'Ankle cuff;Foot in the handle', hipflex: 'Ankle cuff;Foot in the handle', abduct: 'Ankle cuff', adduct: 'Ankle cuff', legcurl: 'Ankle cuff', legext: 'Ankle cuff',
  situp: 'Rope;Ab strap;Straight bar', crunch: 'Rope;Ab strap', twist: 'D-handle;Rope', bend: 'D-handle', pallof: 'D-handle;Rope', wrist: 'Straight bar;D-handle', squat: 'Rope;D-handles;Belt', neck: 'Head harness',
};
const PLACE = {
  lateral: 'Standing;Leaning away;Seated;Lying on the side, bench;Chest on a bench;Cable behind the body', front: 'Standing;Seated;Lying on an incline bench', curl: 'Standing;Seated;Back on an incline bench;Preacher pad;Arm behind the body;Chest on a bench;Back against a wall', pushdown: 'Standing;Leaning over the bar;Kneeling;Cable across the body;Back against a pad',
  triceps: 'Standing, leaning forward;Kneeling;Seated;Cable across the body', press: 'Seated, back supported;Seated, no back support;Standing;Kneeling;Facing the machine', revfly: 'Chest on the pad;Standing;Bent over;Chest on an incline bench;Lying on the back', fly: 'Seated;Standing;Lying on a flat bench;Lying on an incline bench', chestpress: 'Seated;Standing;Chest on the pad;Lying', row: 'Chest on the pad;Seated;Bent over;One hand on a bench;Standing',
  pulldown: 'Seated, legs locked;Kneeling;Side to the machine;Standing;Chest on the pad', straight: 'Standing, leaning forward;Kneeling;Chest on an incline bench', shrug: 'Standing;Seated;Leaning forward a little;Chest on an incline bench', scap: 'Seated;Chest on the pad;Chest on an incline bench;Hanging;Hands on the floor', yraise: 'Chest on an incline bench;Standing;Kneeling', facepull: 'Standing;Seated;Kneeling;Lying on the back',
  situp: 'Kneeling;Decline bench;Floor;Machine;Standing', rotate: 'Standing;Seated;Lying on the side', calf: 'Flat floor;Toes on a step;Machine platform', legcurl: 'Seated;Seated, leaning forward;Lying;Standing;Kneeling', legext: 'Seated upright;Leaning back;Hips off the back pad', thrust: 'Back on a bench;Floor;Machine', neck: 'Lying;Seated;Standing;Hands and knees', wrist: 'Forearm on a bench;Standing;Preacher pad',
};
const MACHINE = { pulldown: 'Cable tower;Weight stack machine;Plates, separate arms', row: 'Weight stack;Plates, separate arms;T-bar with chest pad;Seated cable station', squat: 'Hack squat;Pendulum squat;V-squat;Belt squat;Multi squat;Ground base squat', legpress: '45 degree sled;Horizontal, weight stack;Vertical;Curved path', calf: 'Standing calf machine;Smith machine;Hack squat machine;Leg press' };
const HAS = {
  hands: 'curl pushdown triceps skull front press bench chestpress row pulldown pullup lateral revfly straight facepull shrug upright pushup kickback scap deadlift rdl', width: 'bench pulldown pullup row upright shrug curl press chestpress pushup dip straight scap skull squat',
  angle: 'bench curl yraise shrug press fly chestpress front lateral revfly situp crunch skull scap rdl backext pullover', stance: 'squat legpress lunge deadlift rdl thrust calf seatcalf calfpress legcurl legext swing', feet: 'squat legpress calfpress thrust',
  side: 'curl pushdown triceps skull lateral front press bench chestpress fly revfly row pulldown straight facepull legext legcurl legpress calf seatcalf calfpress rdl thrust shrug scap yraise wrist', grip: 'row pulldown pullup rdl deadlift shrug hang scap straight curl lunge stepup backext swing power bench press lateral revfly fly facepull yraise dip squat legpress',
  part: 'curl pushdown triceps skull lateral front press bench chestpress fly revfly row pulldown pullup straight facepull legext legcurl squat legpress calf seatcalf calfpress rdl thrust pushup dip yraise shrug pullover upright lunge kickback kick abduct adduct',
};
const has = (k, L) => (HAS[k] = HAS[k] instanceof Set ? HAS[k] : new Set(HAS[k].split(' '))).has(L.type);
const KIT = { curl: 'Dumbbells;Barbell;EZ bar;Cable;Machine;Band;Kettlebell', skull: 'EZ bar;Barbell;Dumbbells;Cable;Smith machine', press: 'Dumbbells;Barbell;Smith machine;Machine;Cable;Kettlebell', bench: 'Dumbbells;Barbell;Smith machine;Machine;Swiss bar', deadlift: 'Barbell;Deadlift bar;Trap bar;Dumbbells;Kettlebell;Smith machine', squat: 'Barbell;Smith machine;Machine;Dumbbells;Kettlebell;Safety bar;Cambered bar;Body weight', rdl: 'Barbell;Dumbbells;Smith machine;Cable;Kettlebell;Trap bar', lunge: 'Dumbbells;Barbell;Smith machine;Kettlebell;Body weight',
  row: 'Cable;Dumbbells;Barbell;Machine;Smith machine;Landmine or T-bar', thrust: 'Barbell;Machine;Smith machine;Dumbbells;Body weight', calf: 'Machine;Smith machine;Dumbbells;Barbell;Body weight', shrug: 'Dumbbells;Barbell;Smith machine;Cable;Machine;Trap bar', neck: 'Hand or towel;Plate;Machine;Harness;Band', wrist: 'Dumbbells;Barbell;Cable', fly: 'Cable;Dumbbells;Machine;Band', rotate: 'Cable;Band;Dumbbells', scap: 'Cable;Dumbbells;Barbell;Machine;Body weight', situp: 'Body weight;Plate;Dumbbells;Cable;Machine', crunch: 'Body weight;Plate;Cable;Machine', backext: 'Body weight;Plate;Barbell;Dumbbells;Machine', legraise: 'Body weight;Ankle weight;Dumbbells', dip: 'Body weight;Added weight;Machine', pullup: 'Body weight;Added weight;Machine help;Band help', pushup: 'Body weight;Plate;Weight vest;Band' };
export function options(L, now = {}, inches = 68) {
  if (['jump', 'lean', 'tuck', 'lsit', 'handstand', 'lever', 'plank', 'hollow', 'wallsit', 'bridge', 'climber', 'updown'].includes(L.type) || L.group === 'Cardio') return [];
  const fixed = kitOf(L), free = ['pullup', 'dip', 'pushup', 'legraise'].includes(L.type) && fixed === 'Body weight', kit = free ? now.kit ?? '' : fixed || now.kit || '', out = [], name = L.name, add = (dim, label, picks, more) => picks?.length > 1 && out.push({ dim, label, picks, ...more });
  if ((!fixed && L.type !== 'none') || free) add('kit', 'Equipment', s(KIT[L.type] ?? 'Dumbbells;Barbell;Cable;Machine;Smith machine;Band;Kettlebell;Body weight'));
  if (kit === 'Machine' || (L.type === 'pulldown' && kit === 'Cable')) add('machine', 'Machine', s(MACHINE[L.type] && !/hack|pendulum|v-squat|belt|horizontal|vertical/i.test(name) ? MACHINE[L.type] : 'Weight stack;Weight stacks, separate arms;Plates;Plates, separate arms'));
  if (kit === 'Cable') {
    add('handle', 'Handle', s(HANDLE[L.type] ?? 'D-handle;Rope;Straight bar;Wrist cuff'));
    if (!['pulldown', 'legcurl', 'legext', 'neck'].includes(L.type)) add('height', 'Cable height', heights(inches));
  }
  if (L.type === 'pullup') add('handle', 'Bar', s('Straight bar;Angled ends;Neutral handles;Rings;Thick bar;Towel'));
  if (has('hands', L) && !/neutral|underhand|reverse grip|chin up|hammer|reverse (ez|barbell|dumbbell|cable)/i.test(name)) add('hands', 'Hands', s(['row', 'pulldown', 'pullup'].includes(L.type) ? PULL : ['lateral', 'revfly'].includes(L.type) ? 'Thumb level;Thumb up;Thumb down;Turning during the set' : ['deadlift', 'rdl'].includes(L.type) ? 'Both palms back;Mixed;Hook grip;Palms facing each other' : HANDS));
  if (has('width', L) && !['Dumbbells', 'Kettlebell'].includes(kit) && !/wide|close|narrow/i.test(name)) add('width', L.type === 'dip' ? 'Handle width' : L.type === 'squat' ? 'Hands on the bar' : 'Grip width', s('Narrow;Shoulder width;A little wider;Wide'));
  if (PLACE[L.type] && !/seated|standing|incline|preacher|kneeling|bent-over|chest supported|lying|behind-the-back|bayesian|spider/i.test(name)) add('body', 'Body position', s(PLACE[L.type]));
  if (has('angle', L) && (now.body ? /bench|supported|lying/i.test(now.body) : /incline|decline|bench|seated|chest supported|situp|sit-up/i.test(name)) && !['Machine'].includes(kit)) add('angle', 'Bench angle', s('Decline;Flat;15°;30°;45°;60°;75° or more'));
  if (has('stance', L)) add('stance', 'Feet', s('Close;Hip width;Shoulder width;Wide;Toes out;Toes in'));
  if (has('feet', L)) add('feet', L.type === 'squat' ? 'Heels and feet' : 'Feet on the plate', s(L.type === 'squat' ? 'Flat;Heels raised;Feet forward;Feet low;Feet high' : 'Low;Middle;High'));
  if (has('side', L) && !L.one) add('side', 'Sides', s('Both together;One side at a time;Alternating'));
  if (has('grip', L)) add('aid', 'Grip help and support', s('None;Lifting straps;Figure 8 straps;Hooks;Chalk;Gloves;Wrist wraps;Elbow sleeves;Knee sleeves;Belt;Thick grips'), { many: true });
  if (has('part', L)) add('range', 'Range', s('Full;Full, then half reps in the stretch;Stretched half only;Top half only;Stop short of lockout'), { more: true });
  add('tempo', 'Speed', s('Normal, 2 s down;Slow, 3 s or more down;Pause in the stretch;Pause at the squeeze').filter(() => L.kind === 'reps' && !L.fast), { more: true });
  add('load', 'The weight that you type means', s(['Dumbbells', 'Kettlebell'].includes(kit) ? 'One hand;Both together' : kit === 'Machine' ? 'The whole machine;One side;Plates only' : ['pullup', 'dip', 'pushup'].includes(L.type) ? 'Added weight;Help from the machine' : ['Barbell', 'EZ bar', 'Smith machine', 'Trap bar'].includes(kit) ? 'Bar and plates;Plates only' : ''), { more: true });
  return out;
}
const KEYS = ['kit', 'machine', 'handle', 'hands', 'width', 'height', 'body', 'angle', 'stance', 'feet', 'side', 'range', 'tempo', 'load'], word = x => String(x ?? '').toLowerCase().replace(/, about .*/, '');
const HOLD = /gripps|straps|hooks/i;
export function differs(a = {}, b = {}, free = false) { a ??= {}; b ??= {}; const d = [...KEYS, ...(free ? [] : ['gym'])].filter(k => a[k] && b[k] && word(a[k]) !== word(b[k])); if (a.aid && b.aid && HOLD.test(a.aid) !== HOLD.test(b.aid)) d.push('aid'); return d; }
export function prune(L, g) { for (let i = 0; i < 3; i++) { const on = new Map(options(L, g).map(o => [o.dim, o])); for (const k of [...KEYS, 'aid']) if (!on.has(k) || (k !== 'aid' && g[k] && !on.get(k).picks.some(p => word(p) === word(g[k])))) delete g[k]; } return g; }
export function tidyGear(g) {
  const out = {}; if (!g || typeof g !== 'object') return out;
  for (const k of [...KEYS, 'gym', 'aid', 'note']) { const x = typeof g[k] === 'string' ? g[k].replace(/[|\s]+/g, ' ').trim().slice(0, k === 'note' ? 80 : 60) : ''; if (x) out[k] = x; }
  return out;
}
export const gearText = (g, skip = []) => ['kit', 'machine', 'handle', 'hands', 'width', 'height', 'body', 'angle', 'stance', 'feet', 'side', 'range', 'tempo', 'aid', 'load', 'gym', 'note'].filter(k => g?.[k] && !skip.includes(k) && !(k === 'range' && g[k] === 'Full') && !(k === 'tempo' && /^Normal/.test(g[k])) && !(k === 'aid' && g[k] === 'None')).map(k => k === 'width' ? g[k] + ' grip' : k === 'stance' ? 'feet: ' + g[k].toLowerCase() : k === 'load' ? 'weight = ' + g[k].toLowerCase() : g[k]).join(' · ');
const ANY = [-999, 999];
export function tune(L, g = {}, mine = null) {
  const o = { ...L, fit: { ...L.fit }, checks: { ...L.checks } }, low = L.low > 0 ? 'hi' : 'lo', top = low === 'hi' ? 'lo' : 'hi';
  if (/one side/i.test(g.side ?? '')) o.one = true;
  if (/lying|chest on|bent over|side to|on a bench|decline/i.test(g.body ?? '') || /45|30|15|flat|decline/i.test(g.angle ?? '')) o.fit.tilt = ANY;
  if (/lying on the side/i.test(g.body ?? '')) o.pose = false;
  if (L.type === 'lateral' && /leaning/i.test(g.body ?? '')) { o.fit.tilt = ANY; }
  if (L.type === 'curl' && /incline|behind/i.test(g.body ?? '') && o.checks.drift) o.checks.drift = [25, 40];
  if (L.type === 'curl' && /preacher/i.test(g.body ?? '') && o.hi) o.hi = [o.hi[0], 145, 130];
  for (const k of ['hi', 'lo']) if (mine?.[k] != null && L[k]) { const d = k === 'hi' ? -1 : 1; o[k] = [L[k][0] + ' (your own)', mine[k] + 6 * d, mine[k] + 18 * d]; }
  if (/stretched half|top half/i.test(g.range ?? '')) { o[/stretched/i.test(g.range) ? top : low] = null; o.fit = { ...o.fit, high: ANY, low: ANY, hand: ANY, arm: ANY, sh: ANY, hip: ANY, turn: ANY }; o.min = Math.min(L.min, 15); }
  if (/then half/i.test(g.range ?? '')) { o.partials = true; o.min = Math.min(L.min, 15); o.fit = { ...o.fit, high: ANY, low: ANY }; }
  if (/short of lockout/i.test(g.range ?? '') && o.hi && L.sig !== 'abduct') o.hi = [o.hi[0], o.hi[1] - 15, o.hi[2] - 15];
  if (/^slow/i.test(g.tempo ?? '')) o.ecc = [1.7, 2.5];
  const rest = L.lowerFirst ? 'turn' : 'rest', turn = L.lowerFirst ? 'rest' : 'turn';
  if (/pause in the stretch/i.test(g.tempo ?? '')) o.checks[rest] = o.checks[rest] ?? [0.8, 0.4];
  if (/pause at the squeeze/i.test(g.tempo ?? '')) o.checks[turn] = [0.8, 0.4];
  o.pauseAt = { [rest]: 'the stretch', [turn]: 'the squeeze' };
  return o;
}

export const isBig = L => BIG.has(L.type);
