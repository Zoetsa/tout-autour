import * as React from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'

const badgeVariants = cva('inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[12.5px] font-semibold leading-5', {
  variants: {
    variant: {
      default: 'bg-ink/[.06] text-ink',
      cobalt: 'bg-cobalt-soft text-cobalt-deep',
      butter: 'bg-butter-soft text-charcoal',
      sage: 'bg-sage/35 text-ink',
      tomato: 'bg-tomato/12 text-tomato-deep dark:text-tomato',
    },
  },
  defaultVariants: { variant: 'default' },
})
export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement>, VariantProps<typeof badgeVariants> {}
export function Badge({ className, variant, ...props }: BadgeProps) {
  return <span className={cn(badgeVariants({ variant }), className)} {...props} />
}
