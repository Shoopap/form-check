export const key = s => s.toLowerCase().replace(/[^a-z0-9 ]/g, ' ').replace(/\s+/g, ' ').trim();
export function butler(text, sir) {
  const s = sir ? ' sir' : ''; return String(text).replace(/^Get in position/, `At your service${s}. Get in position`).replace(/^Set done/, `Very good${s}. Set done`).replace(/^Rest is over$/, `Rest is over${s}. Shall we continue`).replace(/Nice work\.?$/, `Nice work${s}`);
}
export function clips(text, has) {
  const out = [], miss = [], gap = [];
  for (const [, part, end] of String(text).matchAll(/(.+?)([.:;?!]+(?=\s|$)|,(?=\s)|$)/gs)) {
    const n = out.length;
    const w = key(part).split(' ').filter(Boolean);
    for (let i = 0; i < w.length;) { let j = w.length; while (j > i && !has(w.slice(i, j).join(' '))) j--; if (j > i) { out.push(w.slice(i, j).join(' ')); gap.push(0); } else miss.push(w[i]); i = Math.max(j, i + 1); }
    if (out.length > n) gap[gap.length - 1] = end === ',' ? .1 : .2;
  }
  return { out, miss, gap };
}
