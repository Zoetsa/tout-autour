import { Camera, ImageUp, ArrowUpRight, Coffee, TrainFront, ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { MODEL_CLASSES, wordFor } from '@/data/vocab'
import { useI18n } from '@/lib/i18n'
import type { Actions } from '@/App'
import type { useCarnet } from '@/lib/carnet'

export const SAMPLES = [
  { url: './samples/sample-bixi.jpg', en: 'BIXI station', fr: 'Station BIXI', noteEn: 'bikes and shop signs', noteFr: 'vélos et enseignes' },
  { url: './samples/sample-chantier.jpg', en: 'Roadwork corner', fr: 'Coin en chantier', noteEn: 'fence and crosswalk', noteFr: 'clôture et passage' },
  { url: './samples/sample-poubelle.jpg', en: 'Sidewalk', fr: 'Trottoir', noteEn: 'a trash can', noteFr: 'une poubelle' },
]

export function Home({ actions, carnet }: { actions: Actions; carnet: ReturnType<typeof useCarnet> }) {
  const { t, lang } = useI18n()
  const recent = carnet.entries.slice(0, 8)
  const today = new Date().toLocaleDateString(lang === 'fr' ? 'fr-CA' : 'en-CA', { weekday: 'long', month: 'long', day: 'numeric' })
  const moments = [
    { k: 'street', title: t.street, body: t.streetDo, time: t.streetTime, Icon: Camera, cls: 'bg-tomato text-white', on: actions.camera },
    { k: 'cafe', title: t.cafe, body: t.cafeDo, time: t.cafeTime, Icon: Coffee, cls: 'bg-butter text-charcoal', on: () => actions.go('carnet') },
    { k: 'metro', title: t.metro, body: t.metroDo, time: t.metroTime, Icon: TrainFront, cls: 'bg-cobalt text-white', on: () => actions.go('reviser') },
  ]

  return (
    <div className="mx-auto max-w-[1120px] px-4 pt-2 lg:px-10 lg:pt-10">
      <header className="animate-rise">
        <p className="text-[14px] font-semibold text-muted first-letter:uppercase">{today}, Montréal</p>
        <h1 className="display mt-1 text-[clamp(44px,7vw,76px)]">{t.hello}</h1>
      </header>

      {/* cover: the street */}
      <section className="relative mt-5 overflow-hidden rounded-[26px] bg-charcoal text-white animate-rise [animation-delay:60ms]">
        <img src={SAMPLES[0].url} alt="" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-black/5" />
        <div className="relative flex min-h-[440px] flex-col p-5 sm:p-8 lg:min-h-[480px]">
          <span className="sticker -rotate-3 self-start bg-butter text-[14px] text-charcoal">{t.tagline}</span>
          <h2 className="display mt-auto max-w-[13ch] pt-10 text-[clamp(42px,6.4vw,80px)] uppercase leading-[.9]">{t.slogan}</h2>
          <p className="mt-4 max-w-[38ch] text-[16px] text-white/85">{t.captureBody}</p>
          <div className="mt-5 flex flex-wrap gap-3">
            <Button size="lg" variant="sun" onClick={actions.camera} id="cta-camera" className="rounded-[16px] font-extrabold"><Camera /> {t.cta}</Button>
            <Button size="lg" variant="ghost" onClick={actions.upload} id="cta-upload" className="rounded-[16px] bg-white/12 text-white backdrop-blur hover:bg-white/20"><ImageUp /> {t.upload}</Button>
          </div>
        </div>
      </section>

      {/* street, café, metro */}
      <section className="mt-9">
        <h2 className="display text-[26px]">{t.momentsTitle}</h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-3">
          {moments.map(({ k, title, body, time, Icon, cls, on }) => (
            <button key={k} onClick={on} className={`group relative flex min-h-[150px] flex-col overflow-hidden rounded-[22px] p-5 text-left transition-transform active:scale-[.98] ${cls}`}>
              <span className="flex w-full items-center justify-between">
                <Icon className="size-7" />
                <span className="rounded-full bg-black/15 px-2.5 py-0.5 text-[13px] font-bold">{time}</span>
              </span>
              <span className="display mt-auto pt-6 text-[26px]">{title}</span>
              <span className="mt-1 flex items-center justify-between gap-2 text-[15px] font-medium opacity-90">{body}<ArrowRight className="size-5 shrink-0 transition-transform group-hover:translate-x-1" /></span>
            </button>
          ))}
        </div>
      </section>

      {/* recent words from your walks */}
      <section className="mt-9 rounded-[26px] bg-charcoal p-5 text-white sm:p-7">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="display text-[30px]">{t.recentTitle}</h2>
            <p className="text-[15px] text-white/65">{t.recentSub}</p>
          </div>
          {recent.length > 0 && <Button variant="sun" onClick={() => actions.go('reviser')} className="rounded-[14px] font-extrabold"><TrainFront /> {t.startReview}</Button>}
        </div>
        {recent.length === 0
          ? <p className="mt-4 max-w-[52ch] text-[15px] text-white/80">{t.recentNone}</p>
          : <ul className="no-scrollbar -mx-5 mt-5 flex gap-3 overflow-x-auto px-5 pb-1 sm:mx-0 sm:px-0">
              {recent.map((e) => {
                const w = wordFor(e.cls)
                return (
                  <li key={e.cls} className="w-[150px] shrink-0">
                    <div className="aspect-square overflow-hidden rounded-[18px]" style={{ background: w.hue }}>
                      {e.photo && <img src={e.photo} alt="" className="h-full w-full object-cover" />}
                    </div>
                    <p className="mt-2 text-[17px] font-extrabold leading-tight" lang="fr">{w.fr}</p>
                    {lang === 'en' && <p className="text-[13px] text-white/60">{w.en}</p>}
                  </li>
                )
              })}
            </ul>}
      </section>

      {/* samples */}
      <section className="mt-9">
        <h2 className="display text-[26px]">{t.samplesTitle}</h2>
        <p className="text-[14px] text-muted">{t.samplesSub}</p>
        <div className="no-scrollbar -mx-4 mt-4 flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-2 sm:mx-0 sm:grid sm:grid-cols-3 sm:overflow-visible sm:px-0">
          {SAMPLES.map((s) => (
            <button key={s.url} onClick={() => actions.sample(s.url, lang === 'fr' ? s.fr : s.en)}
              className="group relative w-[64%] shrink-0 snap-start overflow-hidden rounded-[22px] text-left sm:w-auto">
              <img src={s.url} alt="" className="aspect-[4/5] w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]" loading="lazy" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent" />
              <span className="absolute inset-x-4 bottom-4 text-white">
                <span className="display block text-[21px] leading-tight">{lang === 'fr' ? s.fr : s.en}</span>
                <span className="text-[14px] text-white/80">{lang === 'fr' ? s.noteFr : s.noteEn}</span>
              </span>
              <ArrowUpRight className="absolute right-3 top-3 size-9 rounded-full bg-butter p-2 text-charcoal" />
            </button>
          ))}
        </div>
      </section>
      {/* model scope: what the detector can name, so expectations are honest */}
      <section className="mt-9 border-t hairline pt-5">
        <p className="text-[14px] font-semibold text-muted">{t.modelKnows}</p>
        <ul className="mt-3 flex flex-wrap gap-1.5">
          {MODEL_CLASSES.map((c) => (
            <li key={c} className="flex items-center gap-1.5 rounded-full bg-ink/[.06] px-3 py-1 text-[14px] font-semibold" lang="fr">
              <span className="size-2 rounded-full" style={{ background: wordFor(c).hue }} />{wordFor(c).fr}
            </li>
          ))}
        </ul>
      </section>
      <p className="mt-8 text-center text-[13px] text-muted lg:hidden">{t.privacy}</p>
    </div>
  )
}
