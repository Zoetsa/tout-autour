/**
 * "Mon carnet" storage — the app version of the notebook's vocab_notes.csv.
 * Uses the artifact's private per-viewer database when available,
 * otherwise this browser's localStorage.
 */
import { useEffect, useState, useCallback } from 'react'

export type Entry = { cls: string; fr: string; phrase: string; savedAt: string; photo?: string; seen: number }
type Backend = 'cloud' | 'local' | 'loading'
const KEY = 'tout-autour-carnet-v1'

type Claude = { use: (n: string) => Promise<any> }
const claude = (): Claude | undefined => (window as any).claude

function readLocal(): Entry[] {
  try { return JSON.parse(localStorage.getItem(KEY) || '[]') } catch { return [] }
}
function writeLocal(e: Entry[]) {
  try { localStorage.setItem(KEY, JSON.stringify(e)) } catch { /* private mode */ }
}

export function toCSV(entries: Entry[]) {
  const q = (s: string) => `"${String(s).replace(/"/g, '""')}"`
  return ['date,class,french,phrase', ...entries.map((e) => [e.savedAt.slice(0, 10), e.cls, q(e.fr), q(e.phrase)].join(','))].join('\n')
}

export function useCarnet() {
  const [entries, setEntries] = useState<Entry[]>(() => readLocal())
  const [backend, setBackend] = useState<Backend>('loading')
  const [col, setCol] = useState<any>(null)

  useEffect(() => {
    let unsub: (() => void) | undefined
    let alive = true
    const timer = setTimeout(() => alive && setBackend((b) => (b === 'loading' ? 'local' : b)), 10000)
    ;(async () => {
      const c = claude()
      if (!c) { setBackend('local'); return }
      const [db, user] = await Promise.all([c.use('db'), c.use('user')])
      const id = user ? await user.id() : null
      if (!alive) return
      if (!db || !id) { setBackend('local'); return }
      const ref = db.collection('data/users/' + id)
      setCol(ref)
      unsub = ref.onSnapshot(
        (snap: any) => {
          clearTimeout(timer)
          const list = snap.docs.map((d: any) => d.data() as Entry)
          setEntries(list.sort((a: Entry, b: Entry) => b.savedAt.localeCompare(a.savedAt)))
          setBackend('cloud')
        },
        () => { clearTimeout(timer); setBackend('local'); setCol(null); setEntries(readLocal()) },
      )
    })().catch(() => setBackend('local'))
    return () => { alive = false; clearTimeout(timer); unsub?.() }
  }, [])

  const save = useCallback(async (e: Omit<Entry, 'savedAt' | 'seen'>) => {
    const prev = entries.find((x) => x.cls === e.cls)
    const entry: Entry = { ...e, savedAt: prev?.savedAt ?? new Date().toISOString(), seen: (prev?.seen ?? 0) + 1 }
    if (col) {
      try { await col.doc(e.cls).set(entry); return true } catch { /* fall back */ }
    }
    const next = [entry, ...entries.filter((x) => x.cls !== e.cls)]
    setEntries(next); writeLocal(next); return true
  }, [col, entries])

  const remove = useCallback(async (cls: string) => {
    if (col) { try { await col.doc(cls).delete(); return } catch { /* fall back */ } }
    const next = entries.filter((x) => x.cls !== cls)
    setEntries(next); writeLocal(next)
  }, [col, entries])

  return { entries, backend, save, remove, has: (cls: string) => entries.some((e) => e.cls === cls) }
}
