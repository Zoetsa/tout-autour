import { useMemo, useState } from 'react'
import { Volume2, Trash2, Search, Camera, Copy, Check, BookOpen } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { wordFor } from '@/data/vocab'
import { speak, canSpeak } from '@/lib/speak'
import { toCSV, type useCarnet } from '@/lib/carnet'
import { cn } from '@/lib/utils'
import { useI18n } from '@/lib/i18n'
import type { Actions } from '@/App'

const THEMES = [
  { id: 'all', cls: [] as string[] },
  { id: 'move', cls: ['bixi_bike', 'bixi_station', 'bike_lane', 'crosswalk', 'parking_sign'] },
  { id: 'works', cls: ['construction_fence', 'traffic_cone'] },
  { id: 'street', cls: ['hydrant', 'mailbox', 'trash_bin', 'storefront_sign'] },
] as const

export function Carnet({ carnet, actions }: { carnet: ReturnType<typeof useCarnet>; actions: Actions }) {
  const { t, lang } = useI18n()
  const [q, setQ] = useState('')
  const [theme, setTheme] = useState<(typeof THEMES)[number]['id']>('all')
  const [copied, setCopied] = useState(false)
  const { entries } = carnet
  const fmt = (iso: string) => new Date(iso).toLocaleDateString(lang === 'fr' ? 'fr-CA' : 'en-CA', { month: 'short', day: 'numeric' })

  const list = useMemo(() => {
    const th = THEMES.find((x) => x.id === theme)!
    const needle = q.trim().toLowerCase()
    return entries.filter((e) => {
      const w = wordFor(e.cls)
      return (theme === 'all' || (th.cls as readonly string[]).includes(e.cls)) &&
        (!needle || [w.fr, w.en, w.phrase].some((s) => s.toLowerCase().includes(needle)))
    })
  }, [entries, q, theme])

  return (
    <section className="mx-auto max-w-[1080px] px-4 pt-3 lg:px-10 lg:pt-10">
      <p className="text-[14px] font-bold text-tomato">{t.notebookKicker}</p>
      <h1 className="display mt-1 text-[clamp(44px,7vw,72px)] animate-rise">{t.notebook}</h1>

      {entries.length > 0 && <p className="mt-2 text-[15px] font-semibold text-muted">{t.savedCount(entries.length)}</p>}

      {entries.length === 0 ? (
        <div className="mt-5 grid place-items-center rounded-app border border-dashed border-ink/20 px-6 py-14 text-center">
          <span className="grid size-16 place-items-center rounded-full bg-butter text-charcoal"><BookOpen className="size-7" /></span>
          <h2 className="display mt-5 text-[32px]">{t.emptyT}</h2>
          <p className="mt-2 max-w-[44ch] text-muted">{t.emptyB}</p>
          <Button className="mt-6" size="lg" onClick={actions.camera}><Camera /> {t.firstWord}</Button>
        </div>
      ) : (
        <>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="relative sm:w-80">
              <Search className="pointer-events-none absolute left-4 top-1/2 size-[18px] -translate-y-1/2 text-muted" />
              <Input id="carnet-search" placeholder={t.search} value={q} onChange={(e) => setQ(e.target.value)} className="pl-11" />
            </div>
            <div className="no-scrollbar flex gap-2 overflow-x-auto pb-1">
              {THEMES.map((th) => (
                <button key={th.id} onClick={() => setTheme(th.id)} aria-pressed={theme === th.id}
                  className={cn('shrink-0 rounded-full border px-3.5 py-1.5 text-[14px] font-semibold transition-colors', theme === th.id ? 'border-ink bg-ink text-paper' : 'hairline bg-card')}>
                  {t.themes[th.id]}
                </button>
              ))}
            </div>
          </div>

          {list.length === 0 && <p className="mt-10 text-center text-muted">{t.noMatch(q)}</p>}
          <ul className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {list.map((e) => {
              const w = wordFor(e.cls)
              return (
                <li key={e.cls} className="group flex flex-col overflow-hidden rounded-app border hairline bg-card transition-shadow hover:shadow-print">
                  <div className="relative aspect-[16/10] overflow-hidden" style={{ background: `${w.hue}33` }}>
                    {e.photo && <img src={e.photo} alt="" className="h-full w-full object-cover" />}
                    <span className="absolute left-3 top-3 rounded-full bg-white/90 px-2.5 py-0.5 text-[12px] font-semibold text-charcoal">{t.learned(fmt(e.savedAt))}</span>
                  </div>
                  <div className="flex flex-1 flex-col p-4">
                    <h2 className="display text-[26px] leading-tight [hyphens:auto] [overflow-wrap:break-word]" lang="fr">{w.fr}</h2>
                    {lang === 'en' && <p className="text-[14px] text-muted">{w.en}{w.gender ? ` · ${w.gender === 'f' ? 'fem.' : 'masc.'}` : ''}</p>}
                    <p className="mt-3 text-[17px] font-bold leading-snug" lang="fr">« {w.phrase} »</p>
                    {lang === 'en' && w.phraseEn && <p className="text-[14px] text-muted">{w.phraseEn}</p>}
                    <div className="mt-auto flex items-center justify-between gap-2 pt-3 text-[13px] text-muted">
                      <span>{e.seen > 1 ? t.seen(e.seen) : ''}</span>
                      <span className="flex">
                        {canSpeak() && <Button variant="ghost" size="icon" aria-label={w.fr} onClick={() => speak(`${w.fr}. ${w.phrase}`)}><Volume2 /></Button>}
                        <Button variant="ghost" size="icon" aria-label={`× ${w.fr}`} onClick={() => carnet.remove(e.cls)}><Trash2 /></Button>
                      </span>
                    </div>
                  </div>
                </li>
              )
            })}
          </ul>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-3 text-[13px] text-muted">
            <span>{carnet.backend === 'cloud' ? t.cloud : t.local}</span>
            <Button variant="outline" size="sm" onClick={async () => {
              try { await navigator.clipboard.writeText(toCSV(entries)); setCopied(true); setTimeout(() => setCopied(false), 2000) } catch { /* refused */ }
            }}>{copied ? <Check /> : <Copy />} {copied ? t.copied : t.copy}</Button>
          </div>
        </>
      )}
    </section>
  )
}
