const dist = (a, b) => Math.hypot(a.x - b.x, a.y - b.y), half = (a, b) => ({ x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 });
const LIMB = [[11, 13, 0.65], [13, 15, 0.59], [12, 14, 0.65], [14, 16, 0.59], [23, 25, 0.85], [25, 27, 0.85], [24, 26, 0.85], [26, 28, 0.85]];
const BODY = [11, 12, 13, 14, 15, 16, 23, 24, 25, 26, 27, 28], ENDS = { 15: [17, 19, 21], 16: [18, 20, 22], 27: [29, 31], 28: [30, 32] };
const flip = p => p.map((_, i) => p[!i ? 0 : i < 7 ? (i < 4 ? i + 3 : i - 3) : i % 2 ? i + 1 : i - 1]);
export const place = p => { const a = half(p[11], p[12]), b = half(p[23], p[24]); return { p, ...half(a, b), size: Math.max(dist(a, b), 1.2 * dist(p[11], p[12]), 1.6 * dist(p[23], p[24]), 1) }; };
export function choose(people, w, tap) {
  const c = people.map(place);
  if (!tap) return c.sort((a, b) => b.size * (1.2 - Math.abs(b.x / w - 0.5)) - a.size * (1.2 - Math.abs(a.x / w - 0.5)))[0]?.p;
  const on = z => { const x = [11, 12, 23, 24].map(i => z.p[i].x), more = 0.25 * z.size; return tap.x > Math.min(...x) - more && tap.x < Math.max(...x) + more && dist(z, tap) < 1.2 * z.size; };
  return c.filter(on).sort((a, b) => dist(a, tap) / a.size - dist(b, tap) / b.size)[0]?.p;
}
export function follower(first, t0) {
  const z0 = place(first), me = { ...z0, ref: z0.size, t: t0, at: {}, turn: null, long: {} };
  const apart = (p, q) => BODY.reduce((a, i) => a + dist(p[i], q[i]), 0) / BODY.length / me.size;
  return {
    get me() { return me; },
    span(t) {
      const c = half(me.p[11], me.p[12]).x, own = BODY.filter(i => me.p[i].v > 0.5).map(i => me.p[i].x), more = Math.min(1, Math.abs(t - me.t)) * me.ref;
      return [Math.min(c - 1.55 * me.ref, ...own.map(x => x - 0.4 * me.ref)) - more, Math.max(c + 1.55 * me.ref, ...own.map(x => x + 0.4 * me.ref)) + more];
    },
    next(raw, t) {
      const z = place(raw), dt = Math.abs(t - me.t);
      if (dist(z, me) > Math.min(1.2, 0.3 + 1.2 * dt) * me.ref || z.size > 1.35 * me.ref || z.size < 0.45 * me.ref) return null;
      const ref = Math.max(z.size, me.ref * (1 - 0.02 * Math.min(dt, 5)));
      let p = raw, w = raw.w;
      if (dt < 3) {
        const now = apart(raw, me.p), wide = p => (p[11].x - p[12].x) / me.size, gap = dt >= 0.35, turned = gap ? wide(raw) * wide(me.p) < -0.09 : now > 0.12 && apart(flip(raw), me.p) < 0.5 * now;
        if (!turned) me.turn = null; else if (Math.abs(t - (me.turn ??= t)) < 1) { p = flip(raw); w &&= flip(w); }
      }
      p = p.map(q => ({ ...q }));
      for (const [a, b, len] of LIMB) {
        const last = me.at[b], far = last ? dist(last, p[b]) / ref : 0, long = dist(p[a], p[b]) / (len * ref), own = me.long[b] ?? Math.min(long, 2);
        if (p[a].v && long < Math.max(1.45, 1.3 * own) && (far < 0.35 || far / Math.max(Math.abs(t - last.t), 0.01) < 12)) { if (Math.min(p[a].v, p[b].v) > 0.5) { me.at[b] = { x: p[b].x, y: p[b].y, t }; me.long[b] = own + Math.max(-0.1 * dt, Math.min(0.1 * dt, Math.min(long, 2) - own)); } continue; }
        p[b].v = 0; for (const k of ENDS[b] ?? []) p[k].v = 0;
      }
      p.w = w; Object.assign(me, { x: z.x, y: z.y, size: z.size, ref, t, p });
      return p;
    },
  };
}
export function eyes(model, clock) {
  const c = document.createElement('canvas'), g = c.getContext('2d', { willReadFrequently: false }), see = () => model.detectForVideo(c, clock()), run = () => see().landmarks;
  let him = null, missed = 0, wrong = 0, crowd = false, shirt = null, again = null;
  const s8 = document.createElement('canvas'), g8 = s8.getContext('2d', { willReadFrequently: true }); s8.width = s8.height = 8;
  const colour = (src, p, w, h) => {
    const q = [11, 12, 23, 24].map(i => p[i]), x = q.map(a => a.x), y = q.map(a => a.y), x0 = Math.max(0, Math.min(...x)), y0 = Math.max(0, Math.min(...y)), a = Math.min(w, Math.max(...x)) - x0, b = Math.min(h, Math.max(...y)) - y0;
    if (a < 4 || b < 4) return null;
    g8.drawImage(src, x0 + a * 0.2, y0 + b * 0.2, a * 0.6, b * 0.6, 0, 0, 8, 8); const d = g8.getImageData(0, 0, 8, 8).data; return [0, 1, 2].map(k => { let n = 0; for (let i = k; i < d.length; i += 4) n += d[i]; return n / 64; });
  };
  const back = (src, p, t, w, h) => {
    const z = place(p), me = him.me, same = again && t - again.t < 0.5 && dist(z, again.z) < 0.35 * me.ref && Math.abs(z.size / again.z.size - 1) < 0.25;
    const k = z.size / me.ref, far = dist(z, me) / me.ref, c = crowd && colour(src, p, w, h);
    if (crowd ? k < 0.7 || k > 1.4 || far > 4 || !c || !shirt || Math.hypot(...c.map((x, i) => x - shirt[i])) > 45 : k < 0.5 || k > 2 || far > 1.5) return again = null;
    again = { z, t, since: same ? again.since : t }; if (t - again.since < 0.7) return null;
    him = follower(p, t); again = null; return p;
  };
  const paint = (src, W, H, a, b) => { if (c.width !== W || c.height !== H) { c.width = W; c.height = H; } g.fillStyle = '#000'; if (!src) return g.fillRect(0, 0, W, H); g.drawImage(src, 0, 0, W, H); g.fillRect(0, 0, a, H); g.fillRect(b, 0, W, H); };
  const size = (w, h) => { const k = Math.min(1, 960 / Math.max(w, h)); return [Math.round(w * k), Math.round(h * k), k]; };
  const px = (l, w, h) => l.map(q => ({ x: q.x * w, y: q.y * h, v: q.visibility }));
  const bodies = (r, w, h) => r.landmarks.map((l, i) => Object.assign(px(l, w, h), { w: r.worldLandmarks?.[i]?.map(q => [q.x, q.y, q.z]) }));
  return {
    get him() { return him; },
    people: (src, w, h) => bodies(model.detectForVideo(src, clock()), w, h),
    tapped(src, w, h, tap) {
      const [W, H, k] = size(w, h);
      for (const r of [1, 0.3, 0.2, 0.13]) {
        paint(null, W, H); run(); paint(src, W, H, r === 1 ? 0 : (tap.x - r * w) * k, r === 1 ? W : (tap.x + r * w) * k);
        const p = choose(run().map(l => px(l, w, h)), w, tap); if (p) return p;
      }
      return null;
    },
    follow(p, t, others, src, w, h) { him = p ? follower(p, t) : null; missed = 0; wrong = 2; again = null; crowd = !!others; if (src) shirt = p ? colour(src, p, w, h) : null; },
    look(src, w, h, t) {
      const [W, H, k] = size(w, h);
      if (wrong > 2) { wrong = 0; paint(null, W, H); run(); }
      const [a, b] = him.span(t), wide = missed > 5 && (!crowd || (again && t - again.t < 0.5) || missed % 12 > 5); paint(src, W, H, wide ? 0 : a * k, wide ? W : b * k);
      const raw = bodies(see(), w, h)[0];
      const long = crowd && t - him.me.t > 1, p = raw && ((!long && him.next(raw, t)) || back(src, raw, t, w, h));
      missed = p ? 0 : missed + 1; wrong = raw && !p ? wrong + 1 : 0; return p || null;
    },
  };
}
