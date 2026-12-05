import { useEffect, useMemo, useRef, useState } from 'react'
import { Camera, ImageUp, RotateCcw, RefreshCw, AlertTriangle, SearchX, Sparkles, ArrowUpRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { detect, LOW_CONFIDENCE, type DetectResult } from '@/lib/detector'
import { wordFor } from '@/data/vocab'
import { VocabCard } from '@/components/VocabCard'
import { OnParle } from '@/components/OnParle'
import { SAMPLES } from './Home'
import { cn } from '@/lib/utils'
import { useI18n } from '@/lib/i18n'
import type { Actions } from '@/App'
import type { useCarnet } from '@/lib/carnet'

export type Source = { kind: 'file' | 'sample'; url: string; name: string }
type Phase = 'idle' | 'loading' | 'done' | 'img-error' | 'model-error'

export function Explorer({ source, setSource, actions, carnet }: {
  source: Source | null
  setSource: (s: Source | null) => void
  actions: Actions
  carnet: ReturnType<typeof useCarnet>
}) {
  const { t, lang } = useI18n()
  const [phase, setPhase] = useState<Phase>('idle')
  const [result, setResult] = useState<DetectResult | null>(null)
  const [sel, setSel] = useState<number | null>(null)
  const [msg, setMsg] = useState(0)
  const [drag, setDrag] = useState(false)
  const imgRef = useRef<HTMLImageElement>(null)
  const stamp = useMemo(() => Math.random().toString(36).slice(2), [source])
  const run = useRef(0)

  useEffect(() => {
    setResult(null); setSel(null)
    setPhase(source ? 'loading' : 'idle')
  }, [source])

  useEffect(() => {
    if (phase !== 'loading') return
    const timer = setInterval(() => setMsg((m) => (m + 1) % 3), 1400)
    return () => clearInterval(timer)
  }, [phase])

  const analyse = async () => {
    const img = imgRef.current
    if (!img) return
    const id = ++run.current
    setPhase('loading')
    try {
      const r = await detect(img)
      if (id !== run.current) return
      setResult(r); setSel(r.detections[0]?.id ?? null); setPhase('done')
    } catch (e) {
      console.error(e)
      if (id === run.current) setPhase('model-error')
    }
  }

  const onDrop = (e: React.DragEvent) => {
    e.preventDefault(); setDrag(false)
    const f = e.dataTransfer.files?.[0]
    if (f && f.type.startsWith('image/')) setSource({ kind: 'file', url: URL.createObjectURL(f), name: f.name })
  }

  const dets = result?.detections ?? []
  const current = dets.find((d) => d.id === sel) ?? null
  const groups = useMemo(() => {
    const m = new Map<string, number[]>()
    dets.forEach((d) => m.set(d.cls, [...(m.get(d.cls) ?? []), d.id]))
    return [...m.entries()]
  }, [dets])

  /* ---------- empty state ---------- */
  if (!source) {
    return (
      <section className="mx-auto max-w-[1080px] px-4 pt-3 lg:px-10 lg:pt-10">
        <h1 className="display text-[clamp(40px,6vw,64px)] animate-rise">{t.exploreTitle}</h1>
        <p className="mt-2 max-w-[56ch] text-[16px] text-muted">{t.exploreBody}</p>
        <div onDragOver={(e) => { e.preventDefault(); setDrag(true) }} onDragLeave={() => setDrag(false)} onDrop={onDrop}
          className={cn('mt-7 grid min-h-[300px] place-items-center rounded-app border border-dashed border-ink/25 bg-card p-6 text-center transition-colors', drag && 'border-cobalt bg-cobalt-soft')}>
          <div>
            <span className="mx-auto grid size-16 place-items-center rounded-full bg-cobalt-soft text-cobalt"><Camera className="size-7" /></span>
            <p className="display mt-4 text-[30px]">{drag ? t.dropping : t.drop}</p>
            <p className="mt-1 text-[14px] text-muted">{t.or}</p>
            <div className="mt-4 flex flex-wrap justify-center gap-3">
              <Button size="lg" onClick={actions.camera}><Camera /> {t.takePhoto}</Button>
              <Button variant="outline" size="lg" onClick={actions.upload}><ImageUp /> {t.chooseFile}</Button>
            </div>
          </div>
        </div>
        <h2 className="display mt-10 text-[28px]">{t.orSample}</h2>
        <div className="mt-4 grid grid-cols-3 gap-3 sm:max-w-2xl">
          {SAMPLES.map((s) => {
            const name = lang === 'fr' ? s.fr : s.en
            return (
              <button key={s.url} onClick={() => actions.sample(s.url, name)} className="group relative overflow-hidden rounded-[18px] text-left">
                <img src={s.url} alt={name} className="aspect-[4/5] w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent" />
                <span className="absolute inset-x-2.5 bottom-2 truncate text-[13px] font-semibold text-white">{name}</span>
                <ArrowUpRight className="absolute right-2 top-2 size-7 rounded-full bg-white/90 p-1 text-charcoal" />
              </button>
            )
          })}
        </div>
      </section>
    )
  }

  /* ---------- photo + results ---------- */
  const W = result?.width ?? 1
  const H = result?.height ?? 1
  return (
    <section className="mx-auto max-w-[1240px] px-4 pt-3 lg:px-10 lg:pt-10">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-[14px] font-bold text-tomato">{source.kind === 'sample' ? t.sample : t.yours}</p>
          <h1 className="display mt-1 text-[clamp(36px,5vw,56px)]">
            {phase === 'done' ? (dets.length ? t.found(groups.length) : t.nothing) : phase === 'loading' ? t.looking : t.oops}
          </h1>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" onClick={actions.camera}><RotateCcw /> {t.retake}</Button>
          <Button variant="outline" size="sm" onClick={actions.upload}><ImageUp /> {t.replace}</Button>
        </div>
      </div>

      <div className="mt-5 grid gap-6 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,.85fr)] lg:items-start">
        {/* PHOTO */}
        <div className="lg:sticky lg:top-20">
          <div className="relative mx-auto overflow-hidden rounded-app bg-charcoal shadow-print-lg"
            style={result ? { maxWidth: `min(100%, calc(72vh * ${W / H}))` } : undefined}>
            <div className="relative overflow-hidden">
              <img key={stamp} ref={imgRef} src={source.url} alt={source.name} className={cn('w-full', phase === 'loading' && 'opacity-80')}
                onLoad={analyse} onError={() => setPhase('img-error')} />
              {phase === 'loading' && (
                <div className="pointer-events-none absolute inset-0 overflow-hidden">
                  <div className="h-1/3 w-full animate-scan bg-gradient-to-b from-transparent via-butter/50 to-transparent" />
                </div>
              )}
              {phase === 'done' && (
                <>
                  <svg className="pointer-events-none absolute inset-0 h-full w-full" viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" aria-hidden>
                    {dets.map((d) => {
                      const on = d.id === sel
                      const hue = wordFor(d.cls).hue
                      return (
                        <rect key={d.id} x={d.box.x} y={d.box.y} width={d.box.w} height={d.box.h} rx={6}
                          fill={on ? `${hue}22` : 'none'} stroke={hue} strokeOpacity={sel && !on ? 0.35 : 1}
                          strokeWidth={on ? 3.5 : 2} strokeDasharray={d.conf < LOW_CONFIDENCE ? '7 6' : undefined} vectorEffect="non-scaling-stroke"
                          style={{ transition: 'stroke-opacity .2s, fill .2s' }} />
                      )
                    })}
                  </svg>
                  {dets.map((d) => {
                    const on = d.id === sel
                    const w = wordFor(d.cls)
                    return (
                      <button key={d.id} onClick={() => setSel(d.id)} aria-label={`${d.id}. ${w.fr}`} aria-pressed={on}
                        className={cn('absolute -translate-x-1/2 -translate-y-1/2 animate-pop rounded-full border-2 border-white font-bold text-white shadow-[0_1px_3px_rgba(0,0,0,.45)] transition-transform',
                          on ? 'z-20 grid size-9 scale-110 place-items-center text-[15px]' : 'z-10 grid size-7 place-items-center text-[13px] hover:scale-110')}
                        style={{ left: `${((d.box.x + 4) / W) * 100}%`, top: `${((d.box.y + 4) / H) * 100}%`, background: w.hue }}>
                        {d.id}
                      </button>
                    )
                  })}
                  {current && (
                    <span className="sticker pointer-events-none absolute z-20 max-w-[70%] -translate-y-full -rotate-3 truncate bg-butter text-[16px] text-charcoal"
                      style={{ left: `${(current.box.x / W) * 100}%`, top: `${(current.box.y / H) * 100}%`, marginTop: -6 }}>
                      {wordFor(current.cls).fr}
                    </span>
                  )}
                </>
              )}
            </div>
            {phase === 'loading' && (
              <p className="absolute bottom-4 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-white/95 px-4 py-1.5 text-center shadow" aria-live="polite">
                <span className="text-[16px] font-extrabold text-charcoal">{t.loading[msg]}</span>
                {t.loadingEn[msg] && <span className="ml-2 text-[12px] text-[#6b665e]">{t.loadingEn[msg]}</span>}
              </p>
            )}
          </div>

          {phase === 'done' && dets.length > 0 && (
            <div className="no-scrollbar mt-4 flex gap-2 overflow-x-auto pb-1" role="list" aria-label="Objects found">
              {groups.map(([cls, ids]) => {
                const w = wordFor(cls)
                const on = current?.cls === cls
                return (
                  <button key={cls} role="listitem" onClick={() => setSel(on && ids.length > 1 ? ids[(ids.indexOf(current!.id) + 1) % ids.length] : ids[0])}
                    className={cn('flex shrink-0 items-center gap-2 rounded-full border px-3.5 py-1.5 text-[14px] font-semibold transition-colors', on ? 'border-ink bg-ink text-paper' : 'hairline bg-card')}>
                    <span className="size-2.5 rounded-full" style={{ background: w.hue }} />
                    {w.fr}
                    {ids.length > 1 && <span className="text-[12px] opacity-70">×{ids.length}</span>}
                  </button>
                )
              })}
            </div>
          )}
          {phase === 'done' && <p className="mt-3 text-[13px] text-muted">{t.analysed(result!.ms)}</p>}
        </div>

        {/* SIDE */}
        <div className="min-w-0">
          {phase === 'loading' && (
            <div className="space-y-3" aria-hidden>
              {[0, 1, 2].map((i) => <div key={i} className="h-24 animate-pulse rounded-app bg-ink/[.05]" />)}
            </div>
          )}
          {phase === 'img-error' && (
            <Notice icon={<AlertTriangle />} title={t.imgErrT} tone="tomato" body={t.imgErrB}
              action={<Button variant="outline" onClick={actions.upload}><ImageUp /> {t.another}</Button>} />
          )}
          {phase === 'model-error' && (
            <Notice icon={<AlertTriangle />} title={t.modelErrT} tone="tomato" body={t.modelErrB}
              action={<Button onClick={analyse}><RefreshCw /> {t.retry}</Button>} />
          )}
          {phase === 'done' && dets.length === 0 && (
            <Notice icon={<SearchX />} title={t.noneT} tone="butter" body={t.noneB}
              action={<Button onClick={actions.camera}><Camera /> {t.newPhoto}</Button>} />
          )}
          {phase === 'done' && current && (
            <div className="space-y-5 animate-sheet">
              <VocabCard key={current.id} det={current} count={groups.find(([c]) => c === current.cls)?.[1].length ?? 1}
                saved={carnet.has(current.cls)} img={imgRef.current}
                onSave={(photo) => carnet.save({ cls: current.cls, fr: wordFor(current.cls).fr, phrase: wordFor(current.cls).phrase, photo })} />
              <OnParle cls={current.cls} />
              {groups.length > 1 && (
                <p className="flex items-center gap-2 text-[15px] text-muted"><Sparkles className="size-4 text-tomato" /> {t.tapNumber}</p>
              )}
            </div>
          )}
          {phase === 'done' && current && current.conf < LOW_CONFIDENCE && (
            <Badge variant="butter" className="mt-4">{t.unsure}</Badge>
          )}
        </div>
      </div>
    </section>
  )
}

function Notice({ icon, title, body, action, tone }: { icon: React.ReactNode; title: string; body: string; action: React.ReactNode; tone: 'tomato' | 'butter' }) {
  return (
    <div className={cn('rounded-app p-6', tone === 'tomato' ? 'bg-tomato/10' : 'bg-butter-soft dark:bg-[#3a3424]')}>
      <div className="flex items-start gap-3">
        <span className={cn('mt-1 [&_svg]:size-6', tone === 'tomato' ? 'text-tomato' : 'text-ink')}>{icon}</span>
        <div>
          <h2 className="display text-[28px] leading-tight">{title}</h2>
          <p className="mt-2 text-muted">{body}</p>
          <div className="mt-4">{action}</div>
        </div>
      </div>
    </div>
  )
}
