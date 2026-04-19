import * as React from 'react'
import { cn, DOMAIN_CONFIG } from '@/lib/utils'

export function Card({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        'rounded-md border border-border bg-surface-2 shadow-panel',
        className
      )}
      {...props}
    />
  )
}

export function ProgressBar({
  value,
  max = 10,
  color = 'accent',
}: {
  value: number
  max?: number
  color?: 'accent' | 'muted'
}) {
  const pct = Math.max(0, Math.min(100, (value / max) * 100))
  const tone = color === 'muted' ? 'bg-ink-5' : 'bg-brand'

  return (
    <div className="h-1 w-full rounded-sm bg-surface-4 overflow-hidden">
      <div className={cn('h-full score-fill', tone)} style={{ width: `${pct}%` }} />
    </div>
  )
}

export function Badge({
  variant,
  children,
}: {
  variant: string
  children?: React.ReactNode
}) {
  if (variant in DOMAIN_CONFIG) {
    const cfg = DOMAIN_CONFIG[variant as keyof typeof DOMAIN_CONFIG]
    return (
      <span
        className={cn(
          'inline-flex items-center px-2 py-0.5 rounded-sm border font-mono text-[9px] uppercase tracking-[0.14em] font-medium',
          cfg.bgClass,
          cfg.textClass,
          cfg.borderClass
        )}
      >
        {children ?? cfg.label}
      </span>
    )
  }

  const statusClass =
    variant === 'running'
      ? 'text-ink-2 border-brand/25 bg-brand-dim'
      : variant === 'complete'
      ? 'text-ink-1 border-white/[0.1] bg-surface-3'
      : 'text-ink-3 border-white/[0.08] bg-surface-3'

  return (
    <span
      className={cn(
        'inline-flex items-center px-2 py-0.5 rounded-sm border font-mono text-[9px] uppercase tracking-[0.14em] font-medium',
        statusClass
      )}
    >
      {children ?? variant}
    </span>
  )
}
