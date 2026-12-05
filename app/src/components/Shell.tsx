import { Camera, House, Compass, BookOpen, TrainFront, ShieldCheck } from 'lucide-react'
import { Wordmark } from './Wordmark'
import { cn } from '@/lib/utils'
import { useI18n, type Lang } from '@/lib/i18n'
import type { Route } from '@/App'

export function LangToggle({ className, dark }: { className?: string; dark?: boolean }) {
  const { lang, setLang, t } = useI18n()
  return (
    <div role="radiogroup" aria-label={t.language} className={cn('inline-flex rounded-full p-1 text-[13px] font-extrabold', dark ? 'bg-white/10' : 'bg-ink/[.07]', className)}>
      {(['en', 'fr'] as Lang[]).map((l) => (
        <button key={l} role="radio" aria-checked={lang === l} onClick={() => setLang(l)}
          className={cn('h-8 min-w-[44px] rounded-full px-3 uppercase transition-colors',
            lang === l ? 'bg-butter text-charcoal' : dark ? 'text-white/60 hover:text-white' : 'text-muted hover:text-ink')}>
          {l}
        </button>
      ))}
    </div>
  )
}

export function Shell({ route, go, onCamera, saved, children }: { route: Route; go: (r: Route) => void; onCamera: () => void; saved: number; children: React.ReactNode }) {
  const { t } = useI18n()
  const items: { r: Route; label: string; Icon: typeof House }[] = [
    { r: 'accueil', label: t.home, Icon: House },
    { r: 'explorer', label: t.explore, Icon: Compass },
    { r: 'reviser', label: t.review, Icon: TrainFront },
    { r: 'carnet', label: t.notebook, Icon: BookOpen },
  ]
  return (
    <div className="min-h-full lg:grid lg:grid-cols-[248px_minmax(0,1fr)] lg:bg-[linear-gradient(to_right,#252525_248px,transparent_248px)]">
      <aside className="sticky top-0 hidden h-screen flex-col bg-charcoal px-4 py-6 text-white lg:flex">
        <button onClick={() => go('accueil')} className="self-start px-2 text-[21px]" aria-label="Tout Autour"><Wordmark /></button>
        <nav className="mt-9 flex flex-col gap-1" aria-label="Main">
          {items.map(({ r, label, Icon }) => (
            <button key={r} onClick={() => go(r)} aria-current={route === r ? 'page' : undefined}
              className={cn('flex h-11 items-center gap-3 rounded-[14px] px-3 text-[15px] font-bold transition-colors',
                route === r ? 'bg-white text-charcoal' : 'text-white/65 hover:bg-white/10 hover:text-white')}>
              <Icon className="size-[19px]" /> {label}
              {r === 'carnet' && saved > 0 && <span className="ml-auto rounded-full bg-tomato px-2 text-[12px] text-white">{saved}</span>}
            </button>
          ))}
        </nav>
        <button onClick={onCamera} className="mt-6 flex h-12 items-center justify-center gap-2 rounded-[14px] bg-butter text-[15px] font-extrabold text-charcoal transition-transform active:scale-[.97]">
          <Camera className="size-[19px]" /> {t.cta}
        </button>
        <div className="mt-auto space-y-4">
          <LangToggle dark />
          <p className="flex gap-2 text-[13px] leading-snug text-white/55"><ShieldCheck className="size-4 shrink-0" />{t.privacy}</p>
        </div>
      </aside>

      <div className="flex min-h-full flex-col">
        <header className="sticky top-0 z-30 flex h-14 items-center justify-between bg-paper/90 px-4 backdrop-blur-md lg:hidden" style={{ paddingTop: 'env(safe-area-inset-top, 0px)' }}>
          <button onClick={() => go('accueil')} className="text-[18px]" aria-label="Tout Autour"><Wordmark /></button>
          <LangToggle />
        </header>
        <main className="flex-1 pb-28 lg:pb-12">{children}</main>
      </div>

      <nav className="fixed inset-x-3 bottom-3 z-40 lg:hidden" aria-label="Tabs" style={{ marginBottom: 'env(safe-area-inset-bottom, 0px)' }}>
        <div className="mx-auto grid h-[66px] max-w-md grid-cols-5 items-center rounded-[24px] bg-charcoal px-1 text-white shadow-print-lg">
          {items.slice(0, 2).map(({ r, label, Icon }) => <Tab key={r} on={route === r} onClick={() => go(r)} label={label}><Icon /></Tab>)}
          <div className="flex justify-center">
            <button onClick={onCamera} aria-label={t.takePhoto} className="grid size-[52px] -translate-y-3 place-items-center rounded-[18px] bg-butter text-charcoal ring-4 ring-paper transition-transform active:scale-95">
              <Camera className="size-6" />
            </button>
          </div>
          {items.slice(2).map(({ r, label, Icon }) => <Tab key={r} on={route === r} onClick={() => go(r)} label={label} badge={r === 'carnet' ? saved : 0}><Icon /></Tab>)}
        </div>
      </nav>
    </div>
  )
}

function Tab({ on, onClick, label, children, badge }: { on: boolean; onClick: () => void; label: string; children: React.ReactNode; badge?: number }) {
  return (
    <button onClick={onClick} aria-current={on ? 'page' : undefined}
      className={cn('relative flex h-full flex-col items-center justify-center gap-1 text-[11px] font-bold transition-colors [&_svg]:size-[21px]', on ? 'text-butter' : 'text-white/55')}>
      {children}<span className="max-w-full truncate px-0.5">{label}</span>
      {!!badge && <span className="absolute right-[18%] top-2 min-w-[18px] rounded-full bg-tomato px-1 text-[10.5px] leading-[18px] text-white">{badge}</span>}
    </button>
  )
}
