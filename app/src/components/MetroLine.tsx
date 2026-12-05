import { wordFor } from '@/data/vocab'
import { cn } from '@/lib/utils'

/** A metro line where each station is one French word. Collected stations are filled with the word's colour. */
export function MetroLine({ stations, filled, current, dark, onPick }: {
  stations: string[]; filled: Set<string>; current?: number; dark?: boolean; onPick?: (cls: string) => void
}) {
  return (
    <div className="relative pb-1 pt-[112px]" role="list">
      <div className={cn('absolute inset-x-2 bottom-[13px] h-[8px] rounded-full', dark ? 'bg-white/15' : 'bg-ink/10')} />
      {current !== undefined && stations.length > 1 && (
        <div className="absolute bottom-[13px] left-2 h-[8px] rounded-full bg-cobalt transition-[width] duration-500"
          style={{ width: `calc((100% - 16px) * ${current / (stations.length - 1)})` }} />
      )}
      {current === undefined && <div className="absolute inset-x-2 bottom-[13px] h-[8px] rounded-full bg-cobalt" />}
      <ol className="relative flex justify-between px-0.5">
        {stations.map((c, i) => {
          const w = wordFor(c)
          const name = w.fr.split(' ').slice(1).join(' ')
          const on = filled.has(c)
          const here = current === i
          const Tag = onPick ? 'button' : 'span'
          return (
            <li key={c + i} className="relative flex w-0 justify-center">
              <span className={cn('absolute bottom-[30px] left-1/2 origin-bottom-left -rotate-[52deg] max-w-[128px] truncate whitespace-nowrap text-[13px] font-bold leading-none',
                here ? (dark ? 'text-butter' : 'text-cobalt') : on ? '' : 'opacity-45')} style={{ fontStretch: '85%' }}>
                {name}
              </span>
              <Tag {...(onPick ? { onClick: () => onPick(c), 'aria-label': w.fr } : {})}
                className={cn('relative grid size-[30px] shrink-0 place-items-center rounded-full border-[4px] transition-transform',
                  dark ? 'border-charcoal' : 'border-paper', here && 'scale-125')}
                style={{ background: on || here ? w.hue : dark ? '#3a3a3a' : '#fff', boxShadow: on || here ? 'none' : 'inset 0 0 0 3px rgb(37 71 199)' }}>
                {here && <span className="size-2 rounded-full bg-white" />}
              </Tag>
            </li>
          )
        })}
      </ol>
    </div>
  )
}
