const MODEL = {
  men: { bench: [-26.23, -0.0158, 0.00576, -0.00018, 13.62, -1.357, 0.193], squat: [-29.93, -0.02408, -0.00105, -0.00015, 15.76, -1.554, 0.230], dead: [-33.51, -0.01987, 0.00137, -0.00015, 17.43, -1.781, 0.219] },
  women: { bench: [-41.41, -0.01937, 0.04317, -0.00073, 21.74, -2.455, 0.267], squat: [-32.84, -0.02515, 0.03247, -0.00068, 18.26, -2.016, 0.276], dead: [-32.99, -0.01657, 0.05272, -0.00092, 17.86, -2.002, 0.269] },
};
const POINTS = {
  men: { bench: [1.5, 1.4, 1.3, 1.2, 1.1, 1, .9, .8, .7, .6], curl: [.7, .65, .6, .55, .5, .45, .4, .35, .3, .25], pulldown: [1.2, 1.15, 1.1, 1.05, 1, .95, .9, .85, .8, .75] },
  women: { bench: [.9, .85, .8, .7, .65, .6, .55, .5, .45, .35], curl: [.5, .45, .42, .38, .35, .32, .28, .25, .21, .18], pulldown: [.85, .8, .75, .73, .7, .65, .63, .6, .55, .5] },
};
const ROWS = [
  [/^(Paused )?(Barbell )?Bench Press$/, 'bench', 1, 1], [/^Smith Machine Bench Press$/, 'bench', .97], [/^(Neutral Grip )?Dumbbell Bench Press$/, 'bench', .83], [/^Incline Barbell Bench Press$/, 'bench', .93], [/^(Incline Dumbbell Bench|Neutral Grip Incline Dumbbell) Press$/, 'bench', .83 * .93],
  [/^(Standing|Seated) Barbell Overhead Press$/, 'press', 1], [/^(Seated|Standing|Neutral Grip) Dumbbell Shoulder Press$/, 'press', 1],
  [/^((High|Low) Bar |Paused )?Squat$/, 'squat', 1, 1], [/^(Sumo |Paused )?Deadlift$/, 'dead', 1, 1], [/^(Barbell|EZ Bar|Strict) Curl$/, 'curl', 1], [/^((Wide|Neutral|Close) Grip |Underhand |V-Bar )?Lat Pulldown$/, 'pulldown', 1],
];
export const EXTRA = { squat: ['upper glutes', 'lower glutes'], dead: ['upper glutes', 'lower glutes', 'lower back'] };
export const rowOf = name => ROWS.find(r => r[0].test(name));
const cdf = z => { const t = 1 / (1 + .2316419 * Math.abs(z)), p = .3989423 * Math.exp(-z * z / 2) * t * (.3193815 + t * (-.3565638 + t * (1.781478 + t * (-1.821256 + t * 1.330274)))); return z > 0 ? 1 - p : p; };
const clamp = (x, a, b) => Math.min(b, Math.max(a, x));
export function median(table, who) { const [i, h, a, a2, m, m2] = MODEL[who.sex][table], y = clamp(who.age, 16, 64), w = Math.log(clamp(who.kg, 46, who.sex === 'men' ? 124 : 83)); return Math.exp(i + h * who.cm + a * y + a2 * y * y + m * w + m2 * w * w); }
export const ready = who => !!(MODEL[who.sex] && who.age >= 16 && who.age <= 90 && who.kg >= 35 && who.kg <= 200 && who.cm >= 120 && who.cm <= 230);
export function level(name, kg, who) {
  const r = rowOf(name); if (!r || !ready(who) || !(kg > 0)) return null;
  let [, table, part, exact] = r, x = kg / part;
  if (table === 'press') { x /= who.sex === 'men' ? .72 : .82; table = 'bench'; }
  if (POINTS[who.sex][table] && table !== 'bench') {
    const from = POINTS[who.sex][table], to = POINTS[who.sex].bench, q = x / who.kg, i = clamp(from.findIndex(v => q >= v), 1, 9), j = q < from[9] ? 9 : i, t = (q - from[j]) / (from[j - 1] - from[j]);
    x = who.kg * (q < from[9] ? to[9] * q / from[9] : clamp(to[j] + t * (to[j - 1] - to[j]), 0, to[0])); table = 'bench';
  }
  const at = 100 * cdf(Math.log(x / median(table, who)) / MODEL[who.sex][table][6]);
  if (who.age > 64 || who.age < 16 || who.kg < 46 || who.kg > (who.sex === 'men' ? 124 : 83)) exact = 0;
  return exact ? { at: Math.round(clamp(at, 1, 99)), exact: true } : { at: 5 * Math.round(clamp(at, 5, 95) / 5), exact: false };
}
export const word = at => at < 20 ? 'beginner' : at < 40 ? 'building' : at < 60 ? 'middle' : at < 80 ? 'strong' : 'very strong';
