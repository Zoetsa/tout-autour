import * as React from 'react'
import { Slot } from '@radix-ui/react-slot'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'

/** shadcn/ui Button, restyled: quiet pills, fine edges, a soft lift on the primary action. */
const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full font-semibold tracking-[-0.005em] transition-[transform,background-color,box-shadow,color] duration-200 active:scale-[.97] disabled:pointer-events-none disabled:opacity-45 [&_svg]:size-[1.05em] [&_svg]:shrink-0',
  {
    variants: {
      variant: {
        default: 'bg-cobalt text-white shadow-float hover:bg-cobalt-deep',
        dark: 'bg-ink text-paper hover:bg-ink/85',
        sun: 'bg-butter text-charcoal hover:bg-[#f2cb47]',
        tomato: 'bg-tomato text-white hover:bg-tomato-deep',
        outline: 'border border-ink/15 bg-card text-ink hover:border-ink/40',
        ghost: 'text-ink hover:bg-ink/[.06]',
        glass: 'bg-white/90 text-charcoal backdrop-blur hover:bg-white',
      },
      size: {
        default: 'h-11 px-5 text-[15px]',
        lg: 'h-14 px-7 text-[16px]',
        sm: 'h-9 px-3.5 text-[14px]',
        icon: 'size-11',
      },
    },
    defaultVariants: { variant: 'default', size: 'default' },
  },
)
export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement>, VariantProps<typeof buttonVariants> { asChild?: boolean }
export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(({ className, variant, size, asChild = false, ...props }, ref) => {
  const Comp = asChild ? Slot : 'button'
  return <Comp className={cn(buttonVariants({ variant, size, className }))} ref={ref} {...props} />
})
Button.displayName = 'Button'
export { buttonVariants }
