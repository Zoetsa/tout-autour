import { useState } from 'react'
import { Volume2 } from 'lucide-react'
import { Switch } from '@/components/ui/switch'
import { DIALOGUES, wordFor, type ModelClass } from '@/data/vocab'
import { speak, canSpeak } from '@/lib/speak'
import { cn } from '@/lib/utils'
import { useI18n } from '@/lib/i18n'

export function OnParle({ cls }: { cls: string }) {
  const { t, lang } = useI18n()
  const [en, setEn] = useState(lang === 'en')
  const lines = DIALOGUES[cls as ModelClass]
  if (!lines) return null
  return (
    <section aria-labelledby="on-parle" className="rounded-[26px] bg-cobalt p-5 text-white sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 id="on-parle" className="display text-[34px]">On parle ?</h2>
        <label htmlFor="toggle-en" className="flex items-center gap-2 text-[14px] font-semibold">
          {t.english} <Switch id="toggle-en" checked={en} onCheckedChange={setEn} />
        </label>
      </div>
      <p className="mt-1 text-[14px] text-white/80">{t.onParleSub(wordFor(cls).fr)}</p>
      <ol className="mt-4 space-y-3">
        {lines.map((l, i) => (
          <li key={i} className={cn('flex max-w-[92%] items-end gap-2', l.who === 'B' && 'ml-auto flex-row-reverse')}>
            <span className={cn('grid size-7 shrink-0 place-items-center rounded-full text-[12px] font-bold', l.who === 'A' ? 'bg-butter text-charcoal' : 'bg-tomato')}>{l.who}</span>
            <div className={cn('rounded-[18px] px-4 py-2.5 text-charcoal', l.who === 'A' ? 'rounded-bl-[6px] bg-white' : 'rounded-br-[6px] bg-butter')}>
              <p className="flex items-start gap-2 text-[16px] font-medium" lang="fr">
                <span>{l.fr}</span>
                {canSpeak() && (
                  <button onClick={() => speak(l.fr)} aria-label="Listen" className="mt-0.5 shrink-0 opacity-70 hover:opacity-100"><Volume2 className="size-4" /></button>
                )}
              </p>
              {en && <p className="mt-0.5 text-[14px] opacity-75">{l.en}</p>}
            </div>
          </li>
        ))}
      </ol>
      <p className="mt-4 text-[12px] text-white/70">{t.handWritten}</p>
    </section>
  )
}
