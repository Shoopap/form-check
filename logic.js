import { LIFTS, LEFT, CM, PAIR, SPOT } from './lifts.js';
export { LIFTS };
export const IDX = { nose: [0, 0], ear: [7, 8], idx: [19, 20], sh: [11, 12], el: [13, 14], wr: [15, 16], hip: [23, 24], knee: [25, 26], ank: [27, 28], heel: [29, 30], toe: [31, 32] };
export const JOINT = { nose: 'face', ear: 'head', idx: 'fingertip', sh: 'shoulder', el: 'elbow', wr: 'hand', hip: 'hip', knee: 'knee', ank: 'ankle', heel: 'heel', toe: 'foot' };
export const cameraHint = L => { const [near, far, where, show, side] = SPOT(L); return `Put the phone ${side ?? { side: 'at your side, a little to the front', front: 'in front of you', back: 'behind you' }[L.views[0]]}, ${near} to ${far} feet away, ${where}. ${show}`; };

export function angle(a, b, c) {
  const d = Math.abs((Math.atan2(a.y - b.y, a.x - b.x) - Math.atan2(c.y - b.y, c.x - b.x)) * 180 / Math.PI);
  return d > 180 ? 360 - d : d;
}
const angle3 = (a, b, c) => { const u = a.map((v, k) => v - b[k]), w = c.map((v, k) => v - b[k]); return Math.acos(Math.max(-1, Math.min(1, u.reduce((s, v, k) => s + v * w[k], 0) / Math.max(1e-6, Math.hypot(...u) * Math.hypot(...w))))) * 180 / Math.PI; };
const TRI = { elbow: ['sh', 'el', 'wr'], knee: ['hip', 'knee', 'ank'], hip: ['sh', 'hip', 'knee'], reach: ['hip', 'sh', 'wr'] };
const bend3 = (L, f, s) => f.w && L.sig in TRI && TRI[L.sig].every(j => f.p[IDX[j][s]].v >= 0.5) ? angle3(...TRI[L.sig].map(j => f.w[IDX[j][s]])) : null;
const quant = (a, f) => { const s = [...a].sort((m, n) => m - n); return s[Math.floor(f * (s.length - 1))] ?? 0; };
const top = a => a.reduce((m, v) => Math.max(m, v), -Infinity), low = a => a.reduce((m, v) => Math.min(m, v), Infinity);
const span = a => top(a) - low(a), sway = a => quant(a, 0.95) - quant(a, 0.05);
const mean = a => a.reduce((s, v) => s + v, 0) / a.length;
const dist = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
const half = (a, b) => ({ x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 });
const fromDown = (a, b) => Math.atan2(b.x - a.x, b.y - a.y) * 180 / Math.PI;
export function smooth(x, t, w = 0.1) {
  const n = x.length, med = new Array(n), out = new Array(n), sum = new Float64Array(n + 1);
  for (let i = 0, a = 0, b = 0; i < n; i++) {
    while (t[i] - t[a] > 0.071) a++;
    while (b < n && t[b] - t[i] <= 0.071) b++;
    med[i] = b - a < 3 ? x[i] : quant(x.slice(a, b), 0.5);
    sum[i + 1] = sum[i] + med[i];
  }
  for (let i = 0, a = 0, b = 0; i < n; i++) {
    while (t[i] - t[a] > w + 0.001) a++;
    while (b < n && t[b] - t[i] <= w + 0.001) b++;
    out[i] = (sum[b] - sum[a]) / (b - a);
  }
  return out;
}
const unwrap = x => { let o = 0; return x.map((v, i) => { if (i) { const d = v - x[i - 1]; if (d > 180) o -= 360; if (d < -180) o += 360; } return v + o; }); };

function turns(x, delta) {
  const out = [];
  let hi = 0, lo = 0, way = 0;
  x.forEach((v, i) => {
    if (v > x[hi]) hi = i;
    if (v < x[lo]) lo = i;
    if (way >= 0 && x[hi] - v > delta) { out.push(hi); way = -1; lo = i; }
    else if (way <= 0 && v - x[lo] > delta) { out.push(lo); way = 1; hi = i; }
  });
  out.push(way === 1 ? hi : lo);
  return out;
}
export function moves(t, x, delta) {
  if (x.length < 10) return [];
  const p = turns(x, delta), out = [];
  for (let k = 0; k + 1 < p.length; k++) {
    const a = p[k], b = p[k + 1], travel = x[b] - x[a];
    if (Math.abs(travel) < delta) continue;
    let e = a;
    while ((x[e] - x[a]) / travel < 0.95) e++;
    let s = e;
    while (s > a && (x[s] - x[a]) / travel > 0.05) s--;
    const slow = 0.1 * 0.9 * travel / Math.max(t[e] - t[s], 0.05);
    const still = (i, j) => (x[j] - x[i]) / (t[j] - t[i]) / slow < 1;
    while (s > a && !still(Math.max(a, s - 3), s)) s--;
    while (e < b && !still(e, Math.min(b, e + 3))) e++;
    out.push({ secs: t[e] - t[s], way: travel > 0 ? 1 : -1, a, b, s, e, travel: Math.abs(travel) });
  }
  return out;
}
const SIDE = 0.4;
export function viewOf(frames) {
  const r = [], s = [];
  for (const { p } of frames) { const a = half(p[11], p[12]), b = half(p[23], p[24]), len = Math.max(dist(a, b), 1); r.push(Math.abs((p[11].x - p[12].x) * (b.y - a.y) - (p[11].y - p[12].y) * (b.x - a.x)) / len / len); s.push(p[11].x - p[12].x); }
  const wide = quant(r, 0.5);
  return { wide, view: wide < SIDE ? 'side' : quant(s, 0.5) > 0 ? 'front' : 'back' };
}
const fix = (q, w, h) => {
  const up = Math.min(...q.map(p => p.y)) / h, down = 1 - Math.max(...q.map(p => p.y)) / h, left = Math.min(...q.map(p => p.x)) / w, right = 1 - Math.max(...q.map(p => p.x)) / w;
  if (Math.min(up, down) < 0.01) return up + down < 0.05 ? 'Move the phone back a little.' : down > up ? 'Tilt the phone up a little.' : 'Tilt the phone down a little.';
  return left + right > 0.05 ? 'Go more to the middle.' : 'Move the phone back a little.';
};
export function ready(frames, key, w, h) {
  const L = liftOf(key);
  if (frames.length < 5) return { ok: false, say: 'I cannot see you. Point the phone at your chest.' };
  const { view, wide } = viewOf(frames), P = (n, s) => { const q = frames.map(f => f.p[IDX[n][s]]); return { x: quant(q.map(z => z.x), 0.5), y: quant(q.map(z => z.y), 0.5), v: quant(q.map(z => z.v), 0.5) }; };
  const torso = dist(half(P('sh', 0), P('sh', 1)), half(P('hip', 0), P('hip', 1)));
  if (Math.max(torso, 1.2 * dist(P('sh', 0), P('sh', 1))) < 0.09 * Math.max(w, h)) return { ok: false, say: 'Come closer to the phone.' };
  const out = q => q.x < 0.01 * w || q.x > 0.99 * w || q.y < 0.01 * h || q.y > 0.99 * h;
  const sides = [0, 1].map(s => ({ cut: L.need.find(n => out(P(n, s))), hidden: L.need.find(n => P(n, s).v < 0.5) }));
  const best = PAIR.has(L.sig) && !L.one ? sides.every(s => !s.cut && !s.hidden) : sides.find(s => !s.cut && !s.hidden);
  if (!best) { const s = sides.find(s => s.cut) ?? sides.find(s => s.hidden), look = PAIR.has(L.sig) && !L.one ? [0, 1] : [sides.indexOf(s)]; return s.cut ? { ok: false, cut: true, say: `Your ${JOINT[s.cut]} is out of the picture. ${fix(L.need.flatMap(n => look.map(k => P(n, k))), w, h)}` } : { ok: false, say: `I cannot see your ${JOINT[s.hidden]}. Move the phone.` }; }
  const count = [0, 1].some(s => frames.filter(f => bend3(L, f, s) !== null).length > frames.length / 2);
  if (L.views.length === 1 && L.views[0] === 'side' && view !== 'side' && wide < 0.58) return { ok: false, view, count, say: 'Almost. Move the phone a little more to your side.' };
  if (!L.views.includes(view)) return { ok: false, view, count, say: { side: 'Move the phone. I need to see you from the side.', front: 'Move the phone. I need to see you from the front.', back: 'Move the phone. I need to see you from behind.' }[L.views[0]] };
  return { ok: true, view, say: 'I see you.' };
}
export function metrics(frames, key, heightCm, only = null) {
  const B = typeof heightCm === 'object' ? heightCm : { cm: heightCm }, ARMCM = B.arm || 0.186 * B.cm, TORSOCM = B.torso || 0.288 * B.cm, THIGHCM = B.thigh || 0.245 * B.cm;
  const L = liftOf(key), t = frames.map(f => f.t), { view, wide } = viewOf(frames), n = t.length;
  const both = view !== 'side' && L.views.some(v => v !== 'side');
  const J = {}, seen = [0, 1].map(() => new Array(n).fill(true));
  for (const name of Object.keys(IDX)) J[name] = [0, 1].map(s => {
    const id = IDX[name][s], X = new Array(n), Y = new Array(n);
    let last = -1;
    for (let i = 0; i <= n; i++) {
      const q = i < n && frames[i].p[id];
      if (q) { X[i] = q.x; Y[i] = q.y; if (q.v < 0.5) { if (L.need.includes(name)) seen[s][i] = false; continue; } }
      for (let k = last + 1; k < i && !(last < 0 && i === n); k++) {
        const f = last < 0 ? 1 : i === n ? 0 : (t[k] - t[last]) / (t[i] - t[last]), a = Math.max(last, 0), b = Math.min(i, n - 1);
        X[k] = last < 0 ? X[i] : X[a] + (i === n ? 0 : (X[b] - X[a]) * f); Y[k] = last < 0 ? Y[i] : Y[a] + (i === n ? 0 : (Y[b] - Y[a]) * f);
      }
      last = i;
    }
    return { X, Y };
  });
  const P = (name, s, i) => ({ x: J[name][s].X[i], y: J[name][s].Y[i] }), M = (name, i) => half(P(name, 0, i), P(name, 1, i));
  const count = s => seen[s].filter(Boolean).length;
  const vis = s => L.need.reduce((a, j) => a + frames.reduce((b, f) => b + f.p[IDX[j][s]].v, 0), 0);
  const shW = Math.max(quant(t.map((_, i) => dist(P('sh', 0, i), P('sh', 1, i))), 0.5), 1);
  const torsoDown = i => { const a = M('sh', i), b = M('hip', i); return { x: b.x - a.x, y: b.y - a.y }; };
  const at = {
    elbow: (s, i) => angle(P('sh', s, i), P('el', s, i), P('wr', s, i)),
    knee: (s, i) => angle(P('hip', s, i), P('knee', s, i), P('ank', s, i)),
    hip: (s, i) => angle(P('sh', s, i), P('hip', s, i), P('knee', s, i)),
    reach: (s, i) => angle(P('hip', s, i), P('sh', s, i), P('wr', s, i)),
    abduct: (s, i) => { const d = torsoDown(i), o = P('sh', s, i); return angle({ x: o.x + d.x, y: o.y + d.y }, o, P('el', s, i)); },
    spread: (s, i) => 100 * Math.abs(P('el', s, i).x - M('sh', i).x) / shW,
    ankle: (s, i) => angle(P('knee', s, i), P('ank', s, i), P('toe', s, i)),
    head: (s, i) => { const a = M('ear', i), b = P('nose', 0, i), c = both ? M('sh', i) : P('sh', s, i), d = both ? M('hip', i) : P('hip', s, i); return angle({ x: b.x - a.x, y: b.y - a.y }, { x: 0, y: 0 }, { x: d.x - c.x, y: d.y - c.y }); },
    turn: (s, i) => { const e = P('el', s, i), w = P('wr', s, i), out = Math.sign(P('sh', s, i).x - P('sh', 1 - s, i).x) || 1, fore = Math.max(dist(P('sh', s, i), e) * 0.785, dist(e, w), 1); return Math.asin(Math.max(-1, Math.min(1, out * (w.x - e.x) / fore))) * 180 / Math.PI; },
    tip: (s, i) => { const a = P('sh', s, i), b = P('hip', s, i); return Math.atan2(a.y - b.y, Math.abs(a.x - b.x)) * 180 / Math.PI; },
    bend: (s, i) => { const d = torsoDown(i); return Math.atan2(-d.x, d.y) * 180 / Math.PI; },
    knees: (s, i) => 100 * Math.abs(P('knee', 0, i).x - P('knee', 1, i).x) / shW,
    side: (s, i) => 100 * (M('wr', i).x - M('hip', i).x) / shW,
    rise: (s, i) => (P('toe', s, i).y - P('heel', s, i).y),
    shrug: (s, i) => both ? M('hip', i).y - M('sh', i).y : P('hip', s, i).y - P('sh', s, i).y,
    gap: (s, i) => dist(M('ear', i), both ? M('wr', i) : P('wr', s, i)),
    hand: (s, i) => P('wr', s, i).y - P('idx', s, i).y,
    hands: (s, i) => both ? M('hip', i).y - M('wr', i).y : P('hip', s, i).y - P('wr', s, i).y,
    tall: (s, i) => both ? M('ank', i).y - M('sh', i).y : P('ank', s, i).y - P('sh', s, i).y,
  };
  const wrong = !L.views.includes(view);
  let got = null;
  if (wrong && [0, 1].some(s => frames.some(f => bend3(L, f, s) !== null))) {
    const A = [0, 1].map(s => {
      const x = frames.map(f => bend3(L, f, s)), at1 = x.map((v, i) => i).filter(i => x[i] !== null);
      let k = 0; return x.map((v, i) => { if (v !== null || !at1.length) return v ?? 0; while (k < at1.length && at1[k] < i) k++; const a = at1[k - 1] ?? at1[0], b = at1[k] ?? at1.at(-1); return a === b ? x[a] : x[a] + (x[b] - x[a]) * (t[i] - t[a]) / (t[b] - t[a]); });
    });
    got = [0, 1].map(s => frames.filter(f => bend3(L, f, s) !== null).length); at[L.sig] = (s, i) => A[s][i];
  }
  const reach = s => { const x = t.map((_, i) => at[L.sig]?.(s, i) ?? 0); return quant(x, 0.95) - quant(x, 0.05); };
  const shows = [0, 1].filter(s => count(s) > (both ? 0.7 : 0.6) * n);
  let use = [vis(1) > vis(0) ? 1 : 0];
  if (only !== null) use = [only];
  else if (L.one) use = shows.length === 1 ? shows : shows.length ? [reach(1) > reach(0) ? 1 : 0] : use;
  else if (L.cue.includes(LEFT) && !both && shows.length === 2 && reach(1 - use[0]) > 2 * reach(use[0])) use = [1 - use[0]];
  else if (both) use = shows.length === 1 && !PAIR.has(L.sig) ? shows : [0, 1];
  if (got && only === null) use = use.filter(s => got[s] > 0.3 * Math.max(...got)).length ? use.filter(s => got[s] > 0.3 * Math.max(...got)) : [got[1] > got[0] ? 1 : 0];
  const side = use[0];
  const len = (a, b) => quant(t.map((_, i) => both ? dist(M(a, i), M(b, i)) : dist(P(a, side, i), P(b, side, i))), 0.9);
  const cm = 1 / Math.max(both ? 0 : len('sh', 'el') / ARMCM, len('sh', 'hip') / TORSOCM, both ? 0 : len('hip', 'knee') / THIGHCM, 1 / B.cm);
  const torso = TORSOCM / cm;
  const raw = t.map((_, i) => {
    const wr = both ? M('wr', i) : P('wr', side, i), sh = both ? M('sh', i) : P('sh', side, i), hip = both ? M('hip', i) : P('hip', side, i), ank = both ? M('ank', i) : P('ank', side, i), hand = use.length > 1 ? wr : P('wr', side, i);
    const a = use.map(s => (at[L.sig] ?? (() => 0))(s, i) * (CM.has(L.sig) ? cm : 1));
    return {
      sig: mean(a), sigL: a[0], sigR: a.at(-1), elbow: mean(use.map(s => at.elbow(s, i))), knee: mean(use.map(s => at.knee(s, i))), line: angle(sh, hip, ank),
      arm: fromDown(P('sh', side, i), P('el', side, i)), lean: Math.atan2(sh.x - hip.x, hip.y - sh.y) * 180 / Math.PI, thigh: fromDown(P('hip', side, i), P('knee', side, i)),
      hx: hip.x * cm, hy: hip.y * cm, sx: (sh.x - ank.x) * cm, ahead: (sh.x - P('wr', side, i).x) * Math.sign(sh.x - ank.x) * cm,
      bent: mean(use.map(s => at.hip(s, i))), feetUp: (hip.y - ank.y) * cm, shUp: (hip.y - sh.y) * cm, hipHand: (wr.y - hip.y) * cm, shAnk: (ank.y - sh.y) * cm, handAnk: (wr.y - ank.y) * cm,
      upper: mean(use.map(x => at.abduct(x, i))), handUp: (sh.y - hand.y) / torso, handH: hand.y / torso, shH: sh.y / torso, hipH: hip.y / torso, shX: sh.x / torso, hipX: hip.x / torso, legsH: (ank.y - hip.y) / torso, apart: dist(P('wr', 0, i), P('wr', 1, i)) / torso,
      height: (P(L.ref, side, i).y - P(L.track, side, i).y) * cm, up: -P(L.track, side, i).y * cm / 100,
      body: -(sh.y + hip.y) / 2 * cm, foot: -Math.max(P('toe', 0, i).y, P('toe', 1, i).y) * cm, over: (sh.y - P('wr', side, i).y) * cm,
    };
  });
  const m = {}, col = k => raw.map(r => r[k]);
  for (const k of Object.keys(raw[0])) m[k] = ['arm', 'lean', 'thigh'].includes(k) ? smooth(unwrap(col(k)), t) : smooth(col(k), t, k === 'body' || k === 'foot' ? 0.04 : 0.1);
  m.ok = t.map((_, i) => use.every(s => seen[s][i]));
  m.shows = Object.fromEntries(Object.entries(IDX).map(([name, id]) => [name, frames.map(f => (both ? Math.min(f.p[id[0]].v, f.p[id[1]].v) : f.p[id[side]].v) > 0.5)]));
  m.shows.hand = frames.map(f => use.every(s => f.p[IDX.wr[s]].v > 0.5));
  m.noise = smooth(raw.map((r, i) => Math.abs(r.sig - m.sig[i])), t);
  m.v = m.up.map((_, i) => {
    let a = i, b = i;
    while (a > 0 && t[i] - t[a] < 0.1) a--;
    while (b < n - 1 && t[b] - t[i] < 0.1) b++;
    return b > a ? (m.up[b] - m.up[a]) / (t[b] - t[a]) : 0;
  });
  return { t, side, use, both, view, wide, cm, m, sig: m.sig, badView: wrong };
}

export const CHECK = {
  ceiling: ['Not above shoulder', '°', 'hi', 0, 'Stop at shoulder height'], swing: ['No torso swing', '°', 'swing', 0, 'Keep your body still'],
  drift: ['Elbow stays in place', '°', 'drift', 0, 'Keep your elbow still'], hips: ['Hips still', 'cm', 'hips', 0, 'Keep your hips still'],
  path: ['Shoulders stay over the feet', 'cm', 'path', 0, 'Stay balanced over mid-foot'], soft: ['Elbow only slightly bent', '°', 'soft', 1, 'Do not bend the elbows'],
  knees: ['Knee stays long', '°', 'knees', 1, 'Keep the knees almost straight'], even: ['Both arms even', '°', 'even', 0, 'Raise both arms the same'],
  kip: ['No leg swing', '°', 'kip', 0, 'Keep the legs still'], line: ['Straight body', '°', 'line', 1, 'Keep one straight line, hips up'],
  rest: ['Pause between reps', 's', 'rest', 1, 'Pause between reps'], turn: ['Pause at the turn', 's', 'pause', 1, 'Pause at the turn'],
};
export const ECC = [1.0, 1.6];
const grade = (v, [pass, warn], more) => (more ? v >= pass : v <= pass) ? 'ok' : (more ? v >= warn : v <= warn) ? 'warn' : 'bad';
const liftOf = key => typeof key === 'string' ? LIFTS[key] : key;
const M = 99, still = { sh: [0, 0.35], knee: [0, 50] };
export const FIT = {
  curl: { ...still, tilt: [0, 65], high: [-M, 0.45], low: [-M, -0.4], hand: [0.3, M], arm: [0, 70] }, pushdown: { ...still, tilt: [0, 65], high: [-M, 0.25], low: [-M, -0.5], arm: [0, 50] },
  triceps: { ...still, high: [0.15, M], arm: [0, 75] }, skull: { ...still, tilt: [25, M * 2], high: [0.1, M], arm: [0, 75] }, kickback: { ...still, tilt: [20, 120], high: [-M, 0.2], arm: [0, 50] },
  lateral: { ...still, tilt: [0, 60], high: [-0.45, 0.95], low: [-M, -0.45] }, front: { ...still, tilt: [0, 60], high: [-0.35, M], low: [-M, -0.4], elbow: [0, 65] }, upright: { ...still, tilt: [0, 45], high: [-0.6, 0.6], low: [-M, -0.4], elbow: [20, M * 2] },
  press: { ...still, tilt: [0, 60], high: [0.45, M], low: [-0.55, M] }, rotate: { sh: [0, 0.25], hand: [0, 0.7], knee: [0, 35] },
  bench: { ...still, tilt: [22, M * 2], high: [0.15, M], hand: [0.2, M] }, chestpress: { ...still, tilt: [0, 65], high: [-0.8, 0.9], hand: [0, 0.8], arm: [12, M * 2] },
  fly: { ...still, high: [-0.9, 1.3] }, revfly: { ...still, high: [-1.3, 0.8] }, facepull: { ...still, tilt: [0, 50], high: [-0.4, 1.1], hand: [0, 0.9] },
  pushup: { tilt: [15, M * 2], sh: [0.15, M], hand: [0, 0.55], high: [-M, 0.1], knee: [0, 75] }, dip: { tilt: [0, 65], sh: [0.2, M], hand: [0, 0.5], high: [-M, 0.15] },
  row: { sh: [0, 0.6], high: [-M, 0.25], arm: [12, M * 2], knee: [0, 85] }, pulldown: { tilt: [0, 60], high: [0.4, M], low: [-M, 0.65], hand: [0.35, M], sh: [0, 0.6], knee: [0, 50] },
  pullup: { high: [0.25, M], sh: [0.2, M], hand: [0, 0.85] }, straight: { sh: [0, 0.5], high: [-0.1, M], low: [-M, -0.3], hand: [0.5, M], elbow: [0, 75], knee: [0, 50] },
  pullover: { ...still, tilt: [35, M * 2], elbow: [0, 75] }, yraise: { ...still, elbow: [0, 80], hand: [0.4, M] },
  shrug: { tilt: [0, 60], high: [-M, -0.45], elbow: [0, 35], arm: [0, 28], knee: [0, 25], bend: [0, 28], hand: [0, 0.45], sh: [0.02, 0.45] }, scap: { elbow: [0, 40], knee: [0, 35], bend: [0, 45] },
  legext: { sh: [0, 0.35], hip: [0, 0.35] }, legcurl: { sh: [0, 0.35], hip: [0, 0.35] }, nordic: { sh: [0.4, M] }, squat: { sh: [0.12, M], hip: [0.1, M], tilt: [0, 70], knee: [30, M * 2] },
  legpress: { sh: [0, 0.35], hip: [0, 0.4] }, lunge: { sh: [0.2, M], hip: [0.15, M], tilt: [0, 65] }, stepup: { sh: [0.2, M], tilt: [0, 65] },
  rdl: { turn: [25, M * 2], sh: [0.2, M], knee: [0, 110], legs: [0.8, M], hip: [0, 0.75] }, deadlift: { turn: [20, M * 2], sh: [0.25, M], legs: [0.6, M] }, backext: { turn: [15, M * 2], sh: [0.2, M], knee: [0, 55], hip: [0, 0.45] },
  thrust: { hip: [0.1, M], sh: [0, 0.6], legs: [-M, 1.1] }, kick: { sh: [0, 0.4] }, hipflex: { sh: [0, 0.35], tilt: [0, 45] }, abduct: { sh: [0, 0.25], hip: [0, 0.3] }, adduct: { sh: [0, 0.25], hip: [0, 0.3] },
  calf: { knee: [0, 40], bend: [0, 40], sh: [0, 0.4] }, seatcalf: { knee: [0, 40], sh: [0, 0.25], hip: [0, 0.2] }, calfpress: { knee: [0, 40], sh: [0, 0.25] }, tib: { knee: [0, 40], sh: [0, 0.25] },
  situp: { sh: [0.08, M], hip: [0, 0.6], legs: [-M, 1.1], knee: [0, 75] }, crunch: { hip: [0, 0.4], legs: [-M, 1.1], knee: [0, 60] }, legraise: { sh: [0, 0.45] }, rollout: { tilt: [30, M * 2], knee: [0, 75] },
  twist: { apart: [0, 0.75], sh: [0, 0.8], high: [-M, 0.9], knee: [0, 60] }, bend: { knee: [0, 35], hip: [0, 0.3], elbow: [0, 50] }, pallof: { ...still, tilt: [0, 45], high: [-M, 0.4], low: [-1.1, M], hand: [0, 0.5] },
  neck: { sh: [0, 0.2], elbow: [0, 45], knee: [0, 35] }, wrist: { elbow: [0, 40], arm: [0, 35], sh: [0, 0.2] }, swing: { turn: [15, M * 2], hand: [0.4, M] }, climber: { tilt: [30, M * 2] }, updown: { sh: [0.35, M] },
};
export const ODD = {
  apart: ['', 'your hands are not together'],
  tilt: ['your body is too upright', 'your body is bent over or lying down'], turn: ['your body does not bend forward', ''], high: ['your hands stay too low', 'your hands go too high'], low: ['your hands start too low', 'your hands do not come down'],
  hand: ['your hands hardly move up or down', 'your hands move up and down too much'], sh: ['your body does not go up and down', 'your whole body goes up and down'], hip: ['your hips do not go up and down', 'your hips go up and down too much'],
  elbow: ['your elbows hardly bend', 'your elbows bend too much'], arm: ['your upper arms hardly move', 'your upper arms move too much'], knee: ['your knees hardly bend', 'your knees bend too much'], bend: ['', 'your hips bend too much'], legs: ['you are not standing', 'you are standing'],
};
export function shape({ m, both }, w0, w1) {
  const cut = k => m[k].slice(w0, w1 + 1), sees = (...j) => j.every(k => mean(m.shows[k].slice(w0, w1 + 1)) > 0.7) || undefined, hands = sees('sh', 'hand') && cut('handUp'), trunk = sees('sh', 'hip');
  return { apart: both && sees('wr') && quant(cut('apart'), 0.5), tilt: trunk && quant(cut('lean').map(v => 180 - Math.abs(Math.abs(v) % 360 - 180)), 0.5), turn: trunk && sway(cut('lean')), sh: sees('sh') && sway(cut('shH')), hip: sees('hip') && sway(cut('hipH')), high: hands && quant(hands, 0.95), low: hands && quant(hands, 0.05), hand: hands && sway(cut('handH')),
    legs: sees('hip', 'ank') && quant(cut('legsH'), 0.5), elbow: sees('sh', 'el', 'wr') && sway(cut('elbow')), arm: sees('sh', 'el') && sway(cut('upper')), knee: !both && sees('hip', 'knee', 'ank') && sway(cut('knee')), bend: sees('sh', 'hip', 'knee') && sway(cut('bent')) };
}
export function misfit(L, f) {
  if (L.pose === false) return '';
  for (const [k, [lo, hi]] of Object.entries({ ...FIT[L.type], ...L.fit })) if (Number.isFinite(f[k]) && (f[k] < lo || f[k] > hi)) return ODD[k][f[k] < lo ? 0 : 1];
  return '';
}
export const perArm = L => L.kind === 'reps' && !L.anyLeg && L.need.includes('el') && (L.one || L.cue.includes(LEFT));
export function analyze(frames, key, heightCm, done = true, loose = false) {
  const L = liftOf(key), run = only => count(frames, key, heightCm, done, loose, only);
  if (!perArm(L) || frames.length < 10) return run(null);
  const [a, b] = [0, 1].map(run).sort((x, y) => (x.reps[0]?.w0 ?? 1e9) - (y.reps[0]?.w0 ?? 1e9)), real = r => r.reps.filter(x => !x.gap).length > 1;
  if (!real(a) || !real(b)) return real(a) || real(b) ? (real(a) ? a : b) : run(null);
  const few = a.reps.length < b.reps.length ? a : b, many = few === a ? b : a, mid = r => (r.w0 + r.w1) / 2;
  if (few.reps.filter(r => many.reps.some(q => mid(r) > q.w0 && mid(r) < q.w1)).length > 0.5 * few.reps.length) return run(null);
  if (few.reps.length < 3 && many.reps.length > 5 && few.reps.every(r => r.w1 > many.reps[0].w0 && r.w0 < many.reps.at(-1).w1)) return many;
  a.other = b; b.other = a; return a;
}
function count(frames, key, heightCm, done, loose, only) {
  const L = liftOf(key);
  if (frames.length < 10 || L.kind === 'log') return { kind: L.kind, reps: [] };
  const R = metrics(frames, key, heightCm, only);
  R.kind = L.kind; R.reps = [];
  R.arm = R.use.length === 1 && !L.anyLeg && (L.one || L.cue.includes(LEFT)) ? ['left', 'right'][R.side] : 'both';
  if (L.kind === 'hold') return hold(R, L);
  if (L.kind === 'jump') return jumps(R);
  const { t, m } = R;
  let { sig } = R;
  let V = moves(t, sig, L.min);
  const delta = Math.max(L.min, (L.partials ? 0.3 : 0.45) * quant(V.map(x => x.travel), V.length < 6 ? 0.8 : 0.6));
  if (delta > L.min) V = moves(t, sig, delta);
  const blink = k => { const s = V[k].secs + V[k + 1].secs; return s < 0.4 && s < 0.3 * (V[k - 1].secs + V[k + 2].secs); };
  if (!L.fast) for (let k = 1; k + 2 < V.length;) blink(k) ? V.splice(k, 2) : k++;
  if (L.type === 'twist' || L.type === 'bend') if (V[0]?.way === L.low) { R.sig = m.sig = sig = sig.map(v => -v); V.forEach(v => { v.way *= -1; }); }
  if (!done) { const k = t.findIndex(x => x > t.at(-1) - 1); R.moving = span(sig.slice(k)) > 0.5 * L.min; }
  if (!done) { const z = V.at(-1); R.down = z && z.way === L.low && t.at(-1) - t[z.b] < 0.15 ? t.at(-1) - t[z.s] : 0; }
  if (!done && V.length && t.at(-1) - t[V.at(-1).e] < 0.4) V.pop();
  V.forEach((ecc, k) => {
    const con = ecc.way === L.low && V[L.lowerFirst ? k + 1 : k - 1];
    const wait = con && (L.lowerFirst ? t[con.s] - t[ecc.e] : t[ecc.s] - t[con.e]);
    if (con && wait < 8) R.reps.push(measure(R, L, ecc, con, Math.max(0, wait)));
  });
  R.off = [];
  if (!loose && !R.badView) {
    R.reps.forEach(r => { r.why = misfit(L, shape(R, r.w0, r.w1)); });
    const fit = R.reps.filter(r => !r.why), rom = quant(fit.map(r => r.f.rom), 0.5), secs = quant(fit.map(r => r.ecc.secs + r.con.secs), 0.5), like = (a, b) => a > 0.75 * b && a < 1.35 * b;
    const odd = R.reps.map(r => !!r.why);
    for (const [k, r] of R.reps.entries()) if (r.why) { if (k && k + 1 < odd.length && !odd[k - 1] && !odd[k + 1] && like(r.f.rom, rom) && like(r.ecc.secs + r.con.secs, secs)) { r.why = ''; r.gap = true; } else R.off.push(r); }
    R.reps = R.reps.filter(r => !r.why);
    const run = (k, a, b) => sway(m[k].slice(a, b + 1)), goes = r => Math.min(run('shX', r.w0, r.w1), run('hipX', r.w0, r.w1)), n = R.reps.length, no = R.off.length;
    if (n && !/walking/i.test(L.name)) {
      const core = n > 3 ? R.reps.slice(1, -1) : R.reps, far = run('hipX', core[0].w0, core.at(-1).w1);
      const among = R.off.filter(r => r.w0 > R.reps[0].w0 && r.w0 < R.reps.at(-1).w0).length;
      const roams = far > 1.5 || (far > 0.9 && (quant(R.reps.map(goes), 0.5) > 0.12 || among > n));
      if (roams || (done && among >= 3 && among > n)) { R.reps.forEach(r => { r.why = roams ? 'you walk or move around in the picture' : 'most movements in this video are something else'; }); R.off = [...R.off, ...R.reps].sort((a, b) => a.w0 - b.w0); if (roams) R.off.push(R.off.splice(R.off.findIndex(r => r.why.startsWith('you walk')), 1)[0]); R.reps = []; }
    }
  }
  R.doubt = !loose && done && R.off.length >= 4 && R.off.length > R.reps.length && R.reps.length > 0;
  R.odd = loose || R.doubt;
  const mid = f => quant(R.reps.map(f), 0.5), rom = mid(r => r.f.rom), secs = mid(r => r.ecc.secs + r.con.secs);
  R.reps = R.reps.filter(r => r.f.rom >= (L.partials ? 0.3 : loose ? 0.4 : 0.65) * rom && r.ecc.secs + r.con.secs >= 0.4 * secs);
  const sure = R.reps.filter(r => !r.gap), base = sure.length > 1 ? sure : R.reps, mid2 = f => quant(base.map(f), 0.5), rom2 = mid2(r => r.f.rom), secs2 = mid2(r => r.ecc.secs + r.con.secs);
  if (!loose) R.reps = R.reps.filter(r => { const s = r.ecc.secs + r.con.secs; return !r.gap || (r.f.rom > .7 * rom2 && r.f.rom < 1.6 * rom2 && s > .6 * secs2 && s < 3 * secs2); });
  R.unsure = R.reps.filter(r => r.gap).length > 0.5 * R.reps.length;
  const chains = [];
  for (const r of R.reps) { const c = chains.at(-1); if (c && t[r.w0] - t[c.at(-1).w1] < 7) c.push(r); else chains.push([r]); }
  const full1 = r => r.f.rom > 0.85 * rom && r.ecc.secs + r.con.secs > 0.6 * secs && r.ecc.secs + r.con.secs < 2 * secs;
  if (!loose && top(chains.map(c => c.length)) >= 4) R.reps = chains.filter(c => c.length > 1 || full1(c[0])).flat();
  R.failed = !loose && stuck(R, L);
  const full = quant(R.reps.filter(r => !r.gap).slice(0, 3).map(r => r.f.rom), 0.5);
  R.reps.forEach((r, k) => {
    r.f.kept = 100 * r.f.rom / full;
    r.f.rest = k ? Math.max(0, t[r.w0] - t[R.reps[k - 1].w1]) : undefined;
    r.wrong = R.badView || R.odd; r.tally = L.tally;
    check(r, R, L, k);
  });
  return R;
}
function stuck({ reps, off, t, sig }, L) {
  const good = reps.filter(r => !r.gap), last = reps.at(-1);
  if (L.fast || L.partials || good.length < 4 || L.type === 'twist' || L.type === 'bend') return false;
  const lift = quant(good.map(r => r.con.travel), 0.5), secs = quant(good.map(r => r.con.secs), 0.5), floor = quant(good.map(r => sig[r.con.a]), 0.5);
  if (L.lowerFirst && last.con.travel < 0.65 * lift && last.con.secs >= secs && last.ecc.travel > 0.75 * lift && sig.slice(last.w1).some(x => Math.abs(x - sig[last.con.a]) < 0.5 * last.con.travel)) { reps.pop(); return true; }
  const a = last.w1, z = t.findLastIndex(x => x <= t[a] + 8);
  if (off.some(r => r.w1 > a && r.w0 < z)) return false;
  const V = moves(t.slice(a, z + 1), sig.slice(a, z + 1), Math.max(0.6 * L.min, 0.2 * lift)), k = V.findIndex(x => x.way !== L.low), up = V[k];
  return !!up && !!V[k + 1] && Math.abs(sig[a + up.a] - floor) < 0.3 * lift && up.travel < 0.65 * lift && up.secs >= secs && V[k + 1].travel > 0.6 * up.travel;
}

function measure({ t, m, sig }, L, ecc, con, pause) {
  const i0 = L.lowerFirst ? ecc.a : con.a, i1 = L.lowerFirst ? con.b : ecc.b, w0 = L.lowerFirst ? ecc.s : con.s, w1 = L.lowerFirst ? con.e : ecc.e;
  const last = L.lowerFirst ? con : ecc, E = sig.slice(last.a, last.b + 1);
  const cut = a => a.slice(w0, w1 + 1), sees = (...j) => j.every(k => mean(cut(m.shows[k])) > 0.8) || undefined, S = sig.slice(i0, i1 + 1);
  let blind = 0, run = 0, long = 0;
  for (let i = w0; i < w1; i++) {
    const dt = t[i + 1] - t[i], lost = !m.ok[i] || dt > 0.25;
    if (lost) { blind += dt; run += dt; } else run = 0;
    long = Math.max(long, run);
  }
  const noise = quant(cut(m.noise), 0.8), V = m.v.slice(con.s, con.e + 1).map(Math.abs);
  return {
    i0, i1, w0, w1, ecc, con, checks: [],
    gap: blind > 0.25 * (t[w1] - t[w0]) || long > 0.5 || noise > (L.unit === 'cm' ? Math.max(1.5, L.min / 10) : 10),
    peak: top(V), avg: mean(V),
    f: {
      hi: top(E), lo: low(E), rom: span(S), swing: sees('sh', 'hip') && sway(cut(m.lean)), drift: sees('sh', 'el') && sway(cut(m.arm)), hips: sees('hip') && Math.hypot(sway(cut(m.hx)), sway(cut(m.hy))),
      path: sees('sh', 'ank') && sway(cut(m.sx)), kip: sees('hip', 'knee') && sway(cut(m.thigh)), line: sees('sh', 'hip', 'ank') && quant(cut(m.line), 0.05), knees: sees('hip', 'knee', 'ank') && quant(cut(m.knee), 0.05), soft: sees('sh', 'el', 'wr') && quant(cut(m.elbow), 0.05),
      even: Math.abs(top(cut(m.sigL)) - top(cut(m.sigR))), ecc: ecc.secs, con: con.secs, pause, speed: 0.9 * con.travel / Math.max(con.secs, 0.1), noise,
    },
  };
}

function check(r, R, L, k) {
  const { f } = r, last = L.lowerFirst ? r.con : r.ecc, at = v => last.a + R.sig.slice(last.a, last.b + 1).indexOf(v), unit = L.unit;
  const add = (id, name, v, u, st, i, cue) => r.checks.push({ id, name, text: `${u === 's' ? v.toFixed(1) : Math.round(v)}${u === '°' || u === '%' ? u : ' ' + u}`, st, at: i, cue });
  const half = L.partials && k > 0 && f.kept < 80;
  if (!R.badView && !R.odd) {
    if (L.hi && !half) add('hi', L.hi[0], f.hi, unit, grade(f.hi, L.hi.slice(1), 1), at(f.hi), `${L.hi[0]}: finish the range`);
    if (L.lo && !half) add('lo', L.lo[0], f.lo, unit, grade(f.lo, L.lo.slice(1), 0), at(f.lo), `${L.lo[0]}: finish the range`);
    for (const [id, lim] of Object.entries(L.checks)) {
      const [name, u, feat, more, cue] = CHECK[id], v = f[feat];
      if (v == null || (id === 'swing' && v > 60) || (id === 'even' && R.use.length < 2) || (id === 'kip' && R.view !== 'side')) continue;
      const where = L.pauseAt?.[id]; add(id, where ? `Pause in ${where}` : name, v, u, grade(v, lim, more), id === 'ceiling' ? at(f.hi) : id === 'rest' ? r.w0 : r.w1, where ? `Pause in ${where}` : cue);
    }
  }
  if (k && !L.partials) add('rom', 'Same range as the first reps', f.kept, '%', grade(f.kept, [88, 78], 1), r.w1, 'Your range is shorter than at the start');
  if (L.fast) return;
  add('con', 'Lifting time', f.con, 's', f.con >= 0.4 ? 'ok' : 'warn', r.con.e, 'Lift with control, do not jerk');
  add('ecc', 'Lowering time', f.ecc, 's', grade(f.ecc, [(L.ecc ?? ECC)[1], (L.ecc ?? ECC)[0]], 1), r.ecc.e, `Lower slower, about ${L.ecc ? 'three' : 'two'} seconds`);
}
function jumps(R) {
  const { t, m } = R, y = m.body, still = y.map((v, i) => { let a = i, b = i; while (a > 0 && t[i] - t[a] < 0.15) a--; while (b < y.length - 1 && t[b] - t[i] < 0.15) b++; return span(y.slice(a, b + 1)) < 2.5; });
  for (const v of moves(t, y, 14)) {
    if (v.way < 0) continue;
    let i = v.b;
    const before = [];
    for (let k = v.a; k >= 0 && t[v.b] - t[k] < 6; k--) if (still[k]) before.push(y[k]);
    if (!before.length) continue;
    const up = quant(before, 0.9), stand = quant(before.filter(x => x > up - 5).slice(0, 30), 0.5), cm = y[v.b] - stand, floor = quant(m.foot.slice(Math.max(0, v.a - 15), v.a + 1), 0.5);
    if (mean(m.ok.slice(v.a, v.b + 1).map(Number)) < 0.6) continue;
    if (m.foot[v.b] - floor < 0.4 * cm) continue;
    let a = i, b = i;
    while (a > 0 && y[a] > stand + 0.25 * cm) a--;
    while (b < y.length - 1 && y[b] > stand + 0.25 * cm) b++;
    if (y[b] > stand + 0.25 * cm) continue;
    if (cm < 8 || cm > 100 || t[b] - t[a] > 1.1) continue;
    R.reps.push({ i0: v.a, i1: b, at: i, cm, checks: [], f: {} });
  }
  const best = top(R.reps.map(r => r.cm));
  R.reps.forEach(r => { r.kept = 100 * r.cm / best; });
  return R;
}
const flat = v => Math.abs(v('lean')) > 50;
const HOLD = {
  hang: v => v('elbow') > 140 && v('over') > 25,
  lean: v => v('elbow') > 155 && v('over') < -20 && v('ahead') > 3 && flat(v) && v('line') > 140,
  plank: v => flat(v) && Math.abs(v('lean')) < 130 && v('line') > 140 && v('shAnk') > 2 && v('over') < -10,
  wallsit: v => v('knee') > 65 && v('knee') < 120 && Math.abs(v('lean')) < 25 && Math.abs(v('thigh')) > 55 && Math.abs(v('thigh')) < 120,
  hollow: v => v('feetUp') > 6 && v('shUp') > 5 && v('bent') > 50,
  lsit: v => v('elbow') > 145 && v('over') < -25 && Math.abs(v('lean')) < 45 && Math.abs(v('thigh')) > 65 && Math.abs(v('thigh')) < 130 && v('hipHand') > -5,
  tuck: v => v('elbow') > 145 && v('over') < -20 && flat(v) && v('handAnk') > 3,
  lever: v => v('elbow') > 140 && v('over') > 20 && flat(v),
  flexhang: v => v('elbow') < 110 && v('over') > -12 && v('over') < 35,
  bridge: v => v('bent') > 148 && v('shUp') < -8 && v('knee') > 50 && v('knee') < 130,
  handstand: v => v('shUp') < -25 && v('over') < -20 && v('elbow') > 140,
};
function hold(R, L) {
  const { t, m } = R, inPose = t.map((_, i) => m.ok[i] && HOLD[L.type](k => m[k][i]));
  const runs = [];
  for (let i = 0; i < t.length; i++) if (inPose[i]) { const c = runs.at(-1); if (c && t[i] - t[c.i1] < 0.6) c.i1 = i; else runs.push({ i0: i, i1: i }); }
  const share = r => mean(inPose.slice(r.i0, r.i1 + 1).map(Number));
  R.reps = runs.filter(r => t[r.i1] - t[r.i0] >= 2 && share(r) >= 0.6).map(r => ({ ...r, secs: t[r.i1] - t[r.i0], ahead: quant(m.ahead.slice(r.i0, r.i1 + 1), 0.5), line: quant(m.line.slice(r.i0, r.i1 + 1), 0.2), checks: [], f: {} }));
  return R;
}

export const score = (rep, i = Infinity) => rep.gap || rep.wrong || rep.tally ? null : 100 - rep.checks.reduce((a, c) => a + (c.at <= i ? { ok: 0, warn: 5, bad: 10 }[c.st] : 0), 0);

export function phase(rep, i, lowerFirst) {
  const { ecc, con } = rep;
  if (!ecc) return 0;
  if (i >= ecc.s && i <= ecc.e) return lowerFirst ? 1 : 3;
  if (i >= con.s && i <= con.e) return lowerFirst ? 3 : 1;
  return (lowerFirst ? i > ecc.e && i < con.s : i > con.e && i < ecc.s) ? 2 : 0;
}
export function faults(reps) {
  const cost = {}, good = reps.filter(r => !r.gap);
  for (const r of good) for (const c of r.checks) if (c.st !== 'ok') { const x = cost[c.id] ??= { id: c.id, n: 0, pts: 0, cue: c.cue }; x.n++; x.pts += c.st === 'bad' ? 10 : 5; }
  return Object.values(cost).filter(x => x.n >= Math.max(Math.min(2, good.length), 0.25 * good.length)).sort((a, b) => b.pts - a.pts);
}

export function summary(R) {
  if (!R.reps.length) return null;
  if (R.kind === 'jump') { const h = R.reps.map(r => r.cm), best = top(h); return { kind: 'jump', reps: h.length, best, last: h.at(-1), drop: 100 * (1 - h.at(-1) / best), fix: 100 * (1 - h.at(-1) / best) > 10 ? 'The height dropped more than 10%: end the jumps' : '' }; }
  if (R.kind === 'hold') { const s = R.reps.map(r => r.secs); return { kind: 'hold', reps: s.length, total: s.reduce((a, b) => a + b, 0), best: top(s), ahead: R.reps[0].ahead, badView: R.badView, fix: '' }; }
  const good = R.reps.filter(r => !r.gap), avg = k => mean(good.map(r => r.f[k]));
  if (!good.length) return { kind: 'reps', reps: R.reps.length, scored: 0, fix: '' };
  const S = good.map(r => score(r) ?? 0), bad = faults(R.reps), v = good.map(r => r.f.speed);
  const start = top(v.slice(0, 3));
  return {
    kind: 'reps', reps: R.reps.length, scored: good.length, tally: !!good[0].tally, avg: Math.round(mean(S)), badView: R.badView, odd: R.odd, doubt: R.doubt,
    best: R.reps.indexOf(good[S.indexOf(top(S))]) + 1, worstRep: R.reps.indexOf(good[S.indexOf(low(S))]) + 1,
    clean: good.length === R.reps.length && !R.badView && !R.odd && good.every(r => r.checks.every(c => c.st === 'ok')), fix: R.odd ? '' : bad[0]?.cue ?? '', fixReps: bad[0]?.n ?? 0, fixId: bad[0]?.id ?? '', next: R.odd ? '' : bad[1]?.cue ?? '',
    lower: avg('ecc'), lift: avg('con'), hi: avg('hi'), lo: avg('lo'), rom: avg('rom'),
    kept: good.length > 3 ? Math.round(mean(good.slice(-2).map(r => r.f.kept))) : null,
    slower: good.length > 3 ? Math.max(0, Math.round(100 * (1 - v.at(-1) / start))) : null,
    arm: R.arm,
  };
}

export const BIG = new Set(['press', 'bench', 'chestpress', 'dip', 'row', 'pulldown', 'pullup', 'squat', 'legpress', 'lunge', 'stepup', 'rdl', 'deadlift', 'backext', 'thrust', 'nordic', 'power']);
export function keep(L) {
  if (L.kind !== 'reps') return null;
  if (L.fast) return [3, 9, 'This is a speed lift. Stop when the reps get slow.'];
  if (L.type === 'neck') return [3, 9, 'Neck work stays at medium effort. Stop at tingling, sharp pain or dizziness.'];
  if (L.type === 'rotate' || L.type === 'scap') return [3, 9, 'This is shoulder care. Stay far from failure.'];
  if (L.type === 'pushup') return [2, 3, 'Stop push-ups 2 to 3 reps early for clean reps.'];
  if (BIG.has(L.type)) return [1, 3, 'This is a big lift. Do not fail a rep.'];
  return [0, 1, 'This is a small-muscle lift. It can go to failure.'];
}
export function effort(R, L, past = [], told = null) {
  const goal = keep(L), good = R.reps.filter(r => !r.gap);
  if (!goal || R.odd || R.badView || (good.length < 4 && told == null && !R.failed)) return null;
  const v = good.map(r => r.f.speed), slower = good.length > 3 ? Math.max(0, Math.round(100 * (1 - v.at(-1) / top(v.slice(0, 3))))) : null;
  let broke = 0, fault = '';
  if (!L.fast && good.length) for (const id of new Set(good.at(-1).checks.filter(c => c.st === 'bad').map(c => c.id))) {
    const has = r => r.checks.some(c => c.id === id && c.st === 'bad'), k = good.findLastIndex(r => !has(r)) + 1;
    if (k > 2 && !good.slice(0, 3).some(has) && (!broke || R.reps.indexOf(good[k]) + 1 < broke)) { broke = R.reps.indexOf(good[k]) + 1; fault = good[k].checks.find(c => c.id === id).cue; }
  }
  const own = past.filter(p => p.rir != null && p.slower != null && !p.wrongLift && !p.wrongView).sort((a, b) => Math.abs(a.slower - slower) - Math.abs(b.slower - slower));
  let left, from;
  if (told != null) { left = told > 3 ? [4, 9] : [told, told]; from = 'you'; }
  else if (R.failed) { left = [0, 0]; from = 'seen'; }
  else if (own.length > 3) { const x = quant(own.slice(0, 3).map(p => +p.rir), 0.5); left = [Math.max(0, x - 1), x + 1]; from = 'own'; }
  else { left = slower >= 35 ? [0, 2] : slower >= 15 ? [1, 4] : [3, 9]; from = 'speed'; }
  const [lo, hi, why] = goal, way = (R.failed && !told && lo > 0) || left[1] < lo ? 'far' : left[0] > hi ? 'short' : 'ok';
  const doubt = told === 0 && !R.failed && slower !== null && slower < 12 && !broke;
  const pair = good.length > 4 ? 100 * (1 - Math.max(v.at(-1), v.at(-2)) / top(v.slice(0, 3))) : 0;
  return { slower, pair, broke, fault, left, from, way, lo, hi, why, failed: !!R.failed, clash: told > 0 && !!R.failed, doubt };
}
