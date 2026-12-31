export const key = s => s.toLowerCase().replace(/[^a-z0-9 ]/g, ' ').replace(/\s+/g, ' ').trim();
export function clips(text, has) {
  const out = [], miss = [];
  for (const part of String(text).split(/[.:;?!]+(?:\s+|$)|,\s+/)) {
    const w = key(part).split(' ').filter(Boolean);
    for (let i = 0; i < w.length;) { let j = w.length; while (j > i && !has(w.slice(i, j).join(' '))) j--; if (j > i) out.push(w.slice(i, j).join(' ')); else miss.push(w[i]); i = Math.max(j, i + 1); }
  }
  return { out, miss };
}
