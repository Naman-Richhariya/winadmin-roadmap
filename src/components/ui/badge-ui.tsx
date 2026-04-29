import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

const badgeVariants = cva(
  'inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors',
  {
    variants: {
      variant: {
        default: 'border-blue-500/50 bg-blue-500/20 text-blue-300',
        success: 'border-emerald-500/50 bg-emerald-500/20 text-emerald-300',
        warning: 'border-amber-500/50 bg-amber-500/20 text-amber-300',
        destructive: 'border-red-500/50 bg-red-500/20 text-red-300',
        outline: 'border-white/20 text-white/60',
        locked: 'border-white/10 bg-white/5 text-white/30',
        gold: 'border-amber-400/50 bg-amber-400/20 text-amber-300 font-bold',
      },
    },
    defaultVariants: { variant: 'default' },
  }
);

export interface BadgeUIProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function BadgeUI({ className, variant, ...props }: BadgeUIProps) {
  return <div className={cn(badgeVariants({ variant }), className)} {...props} />;
}

export { BadgeUI, badgeVariants };
