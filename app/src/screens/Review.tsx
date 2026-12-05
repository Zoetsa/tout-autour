import { useMemo, useState } from 'react'
import { Volume2, RotateCcw, Check, Camera, TrainFront } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Switch } from '@/components/ui/switch'
import { wordFor } from '@/data/vocab'
import { MetroLine } from '@/components/MetroLine'
import { speak, canSpeak } from '@/lib/speak'
import { order, record } from '@/lib/review'
import { useI18n } from '@/lib/i18n'
import { cn } from '@/lib/utils'
import type { Actions } from '@/App'
import type { useCarnet } from '@/lib/carnet'

export function Review({ carnet, actions }: { carnet: ReturnType<typeof useCarnet>; actions: Actions }) {
  const { t, lang } = useI18n()
  const saved = carnet.entries
  const [round, setRound] = useState(0)
  const deck = useMemo(() => order(saved.map((e) => e.cls)).slice(0, 8), [saved.length, round]) // eslint-disable-line react-hooks/exhaustive-deps
  const [i, setI] = useState(0)
  const [flipped, setFlipped] = useState(false)
  const [auto, setAuto] = useState(true)
  const [res, setRes] = useState<Record<string, boolean>>({})
  const done = i >= deck.length
  const cls = deck[Math.min(i, deck.length - 1)] ?? 'trash_bin' // placeholder only when the deck is empty (empty state is shown)
  const w = wordFor(cls)
  const entry = saved.find((e) => e.cls === cls)
  const [article, ...rest] = w.fr.split(' ')

  const flip = () => { setFlipped(true); if (auto && canSpeak()) speak(w.fr) }
  const answer = (ok: boolean) => { record(cls, ok); setRes((r) => ({ ...r, [cls]: ok })); setFlipped(false); setI((n) => n + 1) }
  const restart = () => { setRes({}); setI(0); setFlipped(false); setRound((r) => r + 1) }
  const knownN = Object.values(res).filter(Boolean).length

  return (
    <section className="mx-auto max-w-[760px] px-4 pt-2 lg:pt-10">
      <h1 className="display text-[clamp(38px,6vw,60px)] animate-rise">{t.reviewTitle}</h1>
      <p className="mt-2 max-w-[52ch] text-[16px] text-muted">{t.reviewSub}</p>

      {deck.length === 0 ? (
        <div className="mt-6 rounded-[26px] bg-charcoal p-6 text-white sm:p-8">
          <TrainFront className="size-8 text-butter" />
          <h2 className="display mt-4 text-[30px]">{t.reviewEmptyT}</h2>
          <p className="mt-2 max-w-[46ch] text-[16px] text-white/80">{t.reviewEmptyB}</p>
          <Button size="lg" variant="sun" className="mt-6 rounded-[16px] font-extrabold" onClick={actions.camera}><Camera /> {t.cta}</Button>
        </div>
      ) : <>
      {/* the ride: one station per card of this session */}
      <div className="no-scrollbar mt-4 overflow-x-auto rounded-[22px] bg-charcoal pb-3 text-white">
        <div className="min-w-[440px] pl-9 pr-24"><MetroLine stations={deck} filled={new Set(Object.keys(res).filter((k) => res[k]))} current={Math.min(i, deck.length - 1)} dark /></div>
      </div>

      {!done ? (
        <div className="mt-5">
          <p className="flex items-center gap-2 text-[14px] font-bold text-muted">
            <TrainFront className="size-4" /> {t.nextStation} · {i + 1}/{deck.length}
          </p>
          <div className="mt-3 overflow-hidden rounded-[26px] border hairline bg-card shadow-print">
            <div className="relative aspect-[4/3] max-h-[320px] w-full overflow-hidden sm:aspect-[16/9]" style={{ background: w.hue }}>
              {entry?.photo
                ? <img src={entry.photo} alt="" className="h-full w-full object-cover" />
                : <div className="grid h-full place-items-center p-6 text-center text-white">
                    <span className="display text-[clamp(30px,6vw,48px)]">{w.en}</span>
                  </div>}
              {!flipped && <span className="sticker absolute bottom-4 left-4 -rotate-2 bg-butter text-[16px] text-charcoal">{t.whatIsIt}</span>}
            </div>
            <div className="p-5 sm:p-6">
              {!flipped ? (
                <Button size="lg" variant="dark" className="w-full rounded-[16px]" onClick={flip} id="flip">{t.flip}</Button>
              ) : (
                <div className="animate-sheet">
                  <p className="flex flex-wrap items-center gap-2" lang="fr">
                    <span className={cn('rounded-full px-3 py-0.5 text-[16px] font-extrabold text-white', w.gender === 'f' ? 'bg-tomato' : 'bg-cobalt')}>{article}</span>
                    <span className="text-[13px] font-semibold text-muted">{w.gender === 'f' ? t.fem : t.masc}</span>
                  </p>
                  <h2 className="display mt-2 text-[clamp(34px,6vw,52px)] [hyphens:auto] [overflow-wrap:break-word]" lang="fr">{rest.join(' ')}</h2>
                  {lang === 'en' && <p className="mt-1 text-[16px] text-muted">{w.en}</p>}
                  <p className="mt-3 text-[18px] font-semibold" lang="fr">« {w.phrase} »</p>
                  {lang === 'en' && <p className="text-[15px] text-muted">{w.phraseEn}</p>}
                  <div className="mt-5 grid grid-cols-[auto_1fr_1fr] gap-2">
                    <Button variant="outline" size="icon" aria-label={t.word} onClick={() => speak(`${w.fr}. ${w.phrase}`)} disabled={!canSpeak()} className="size-12"><Volume2 /></Button>
                    <Button variant="outline" className="h-12 rounded-[16px] px-3" onClick={() => answer(false)}><RotateCcw /> {t.again}</Button>
                    <Button className="h-12 rounded-[16px] px-3" onClick={() => answer(true)}><Check /> {t.know}</Button>
                  </div>
                </div>
              )}
            </div>
          </div>
          <label htmlFor="auto-say" className="mt-4 flex items-center gap-3 text-[14px] font-semibold text-muted">
            <Switch id="auto-say" checked={auto} onCheckedChange={setAuto} className="bg-ink/15" /> {t.listenFirst}
          </label>
        </div>
      ) : (
        <div className="mt-5 rounded-[26px] bg-cobalt p-6 text-white sm:p-8 animate-sheet">
          <p className="display text-[clamp(44px,8vw,72px)] uppercase">{t.doneTitle}</p>
          <p className="mt-3 max-w-[44ch] text-[17px] text-white/85">{t.doneBody(knownN, deck.length - knownN)}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Button size="lg" variant="sun" className="rounded-[16px] font-extrabold" onClick={restart}><RotateCcw /> {t.restart}</Button>
            <Button size="lg" variant="ghost" className="rounded-[16px] bg-white/12 text-white hover:bg-white/20" onClick={actions.camera}><Camera /> {t.cta}</Button>
          </div>
        </div>
      )}
      </>}
    </section>
  )
}
