import { cn } from '@/lib/utils'
export function Wordmark({ className }: { className?: string }) {
  return (
    <span className={cn('display inline-flex items-center gap-[0.22em] leading-none', className)} aria-label="Tout Autour">
      <span className="grid size-[1.05em] place-items-center rounded-full bg-cobalt text-[0.62em] text-white" aria-hidden>T</span>
      <span>Tout Autour</span>
    </span>
  )
}
