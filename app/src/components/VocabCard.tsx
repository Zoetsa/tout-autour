import { useState } from 'react'
import { Volume2, BookmarkPlus, BookmarkCheck } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { wordFor } from '@/data/vocab'
import { speak, canSpeak } from '@/lib/speak'
import { LOW_CONFIDENCE, type Detection } from '@/lib/detector'
import { Check } from 'lucide-react'
import { cn } from '@/lib/utils'
import { useI18n } from '@/lib/i18n'

/** Small square crop of the detected object, kept with the saved word (like a photo stuck in a notebook). */
function crop(img: HTMLImageElement | null, d: Detection): string | undefined {
  if (!img) return
  try {
    const side = Math.max(d.box.w, d.box.h) * 1.15
    const cx = d.box.x + d.box.w / 2
    const cy = d.box.y + d.box.h / 2
    const c = document.createElement('canvas')
    c.width = c.height = 220
    c.getContext('2d')!.drawImage(img, cx - side / 2, cy - side / 2, side, side, 0, 0, 220, 220)
    return c.toDataURL('image/jpeg', 0.72)
  } catch { return }
}

export function VocabCard({ det, count, saved, onSave, img }: {
  det: Detection; count: number; saved: boolean; img: HTMLImageElement | null; onSave: (photo?: string) => Promise<boolean>
}) {
  const { t, lang } = useI18n()
  const w = wordFor(det.cls)
  const [justSaved, setJustSaved] = useState(false)
  const [busy, setBusy] = useState(false)
  const [noVoice, setNoVoice] = useState(false)
  const [article, ...rest] = w.fr.split(' ')
  const say = (s: string) => { if (!speak(s)) setNoVoice(true) }
  const thumb = crop(img, det)

  return (
    <article className="relative overflow-hidden rounded-[26px] border hairline bg-card shadow-print">
      {/* sheet grabber on phones */}
      <div className="mx-auto mt-2.5 h-1 w-10 rounded-full bg-ink/15 lg:hidden" aria-hidden />
      <div className="flex items-start gap-4 px-5 pt-4 lg:pt-6">
        <div className="min-w-0 flex-1">
          <p className="text-[14px] font-bold text-muted">
            N° {det.id}{count > 1 ? ` · ${t.inPhoto(count)}` : ''}
          </p>
          <p className="mt-3" lang="fr"><span className={cn('rounded-full px-3 py-0.5 text-[16px] font-extrabold text-white', w.gender === 'f' ? 'bg-tomato' : 'bg-cobalt')}>{article}</span></p>
          <h2 className="display mt-2 text-[clamp(32px,3.8vw,46px)] [hyphens:auto] [overflow-wrap:break-word]" lang="fr">{rest.join(' ')}</h2>
          {lang === 'en' && <p className="mt-1 text-[16px] text-muted">{w.en}</p>}
          <div className="mt-3 flex flex-wrap gap-1.5">
            {w.gender && <Badge variant={w.gender === 'f' ? 'tomato' : 'cobalt'}>{w.gender === 'f' ? t.fem : t.masc}</Badge>}
            <Badge variant={det.conf < LOW_CONFIDENCE ? 'butter' : 'sage'}>{t.sure(Math.round(det.conf * 100))}</Badge>
          </div>
        </div>
        {thumb && <img src={thumb} alt="" className="size-20 shrink-0 rounded-[16px] object-cover ring-1 ring-ink/10 sm:size-24" />}
      </div>

      <div className="mx-5 mt-5 border-l-2 pl-4" style={{ borderColor: w.hue }}>
        <p className="text-[20px] font-bold leading-snug" lang="fr">« {w.phrase} »</p>
        {lang === 'en' && w.phraseEn && <p className="mt-1 text-[15px] text-muted">{w.phraseEn}</p>}
      </div>

      <div className="flex flex-wrap gap-2 px-5 pb-5 pt-5">
        <Button variant="outline" onClick={() => say(w.fr)} disabled={!canSpeak()}><Volume2 /> {t.word}</Button>
        <Button variant="outline" onClick={() => say(w.phrase)} disabled={!canSpeak()}><Volume2 /> {t.phrase}</Button>
        <Button variant={saved ? 'outline' : 'dark'} disabled={busy} className={saved ? 'ml-auto border-sage-deep text-ink' : 'ml-auto'}
          onClick={async () => { setBusy(true); await onSave(thumb); setBusy(false); setJustSaved(true); setTimeout(() => setJustSaved(false), 2200) }}>
          {saved ? <BookmarkCheck /> : <BookmarkPlus />} {saved ? t.saved : t.save}
        </Button>
      </div>
      {(!canSpeak() || noVoice) && <p className="-mt-3 px-5 pb-4 text-[13px] text-muted">{t.noVoice}</p>}

      {justSaved && (
        <div role="status" className="absolute inset-x-5 top-4 flex animate-sheet items-center gap-2 rounded-full bg-ink px-4 py-2.5 text-[14px] font-semibold text-paper shadow-print-lg">
          <Check className="size-4 text-sage" /> {t.savedToast}
        </div>
      )}
    </article>
  )
}
