/** Tiny per-device review memory: words missed last time come first. */
const KEY = 'tout-autour-review'
type Stats = Record<string, { ok: number; miss: number; last: number }>
export function loadStats(): Stats {
  try { return JSON.parse(localStorage.getItem(KEY) || '{}') } catch { return {} }
}
export function record(cls: string, ok: boolean) {
  const s = loadStats()
  const e = s[cls] ?? { ok: 0, miss: 0, last: 0 }
  if (ok) e.ok++; else e.miss++
  e.last = Date.now()
  s[cls] = e
  try { localStorage.setItem(KEY, JSON.stringify(s)) } catch { /* storage off */ }
}
/** missed-most first, then least recently seen */
export function order(classes: string[]): string[] {
  const s = loadStats()
  const score = (c: string) => (s[c] ? s[c].miss - s[c].ok : 0)
  return [...classes].sort((a, b) => score(b) - score(a) || (s[a]?.last ?? 0) - (s[b]?.last ?? 0))
}
