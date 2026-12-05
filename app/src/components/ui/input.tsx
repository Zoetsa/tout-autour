import * as React from 'react'
import { cn } from '@/lib/utils'
export const Input = React.forwardRef<HTMLInputElement, React.InputHTMLAttributes<HTMLInputElement>>(({ className, ...props }, ref) => (
  <input ref={ref} className={cn('h-12 w-full rounded-full border border-ink/12 bg-card px-4 text-base text-ink placeholder:text-muted focus:border-cobalt focus:outline-none', className)} {...props} />
))
Input.displayName = 'Input'
