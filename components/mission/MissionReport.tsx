'use client'

import { useMissionStore } from '@/store/missionStore'
import { cn } from '@/lib/utils'
import type { ElementType, ReactNode } from 'react'
import {
  CheckCircle2,
  AlertTriangle,
  Calendar,
  DollarSign,
  Target,
  Lightbulb,
  ArrowRight,
  TrendingUp,
} from 'lucide-react'

function Section({
  icon: Icon,
  title,
  children,
  className,
}: {
  icon: ElementType
  title: string
  children: ReactNode
  className?: string
}) {
  return (
    <div className={cn('space-y-2', className)}>
      <div className="flex items-center gap-2">
        <Icon className="w-3.5 h-3.5 text-ink-4" />
        <span className="text-[9px] font-mono font-medium uppercase tracking-[0.16em] text-ink-4">
          {title}
        </span>
      </div>
      <div className="pl-5">{children}</div>
    </div>
  )
}

export function MissionReport() {
  const { activeMission } = useMissionStore()
  const report = activeMission?.report

  if (!report) return null

  return (
    <div className="border-t border-border bg-surface-1">
      {/* Header */}
      <div className="px-5 py-3.5 border-b border-border flex items-center gap-3 bg-surface-2/40 shadow-[inset_3px_0_0_0_rgba(59,130,246,0.75)]">
        <CheckCircle2 className="w-4 h-4 text-ink-3 shrink-0" strokeWidth={1.5} />
        <span className="text-[13px] font-semibold text-ink-0 tracking-tight">
          Execution report
        </span>
        <div className="ml-auto font-mono text-[11px] text-ink-3 tabular-nums">
          CONF <span className="text-ink-1">{report.confidenceScore}</span>
          <span className="text-ink-5"> / 100</span>
        </div>
      </div>

      {/* Report body */}
      <div className="p-5 grid grid-cols-1 lg:grid-cols-2 gap-6 max-h-[60vh] overflow-y-auto">
        {/* Left column */}
        <div className="space-y-4">
          <Section icon={Target} title="Root Cause">
            <p className="text-[12px] text-ink-2 leading-relaxed">{report.rootCauseAnalysis}</p>
          </Section>

          <Section icon={Lightbulb} title="Final Solution">
            <p className="text-[12px] text-ink-2 leading-relaxed">{report.finalSolution}</p>
          </Section>

          <Section icon={CheckCircle2} title="Why It Works">
            <p className="text-[12px] text-ink-2 leading-relaxed">{report.whyItWorks}</p>
          </Section>

          <Section icon={ArrowRight} title="Step-by-Step Plan">
            <div className="space-y-1.5">
              {report.stepByStepPlan.map((step, i) => (
                <div key={i} className="flex gap-2.5">
                  <span className="text-[9px] font-mono font-medium text-ink-4 bg-surface-3 border border-border rounded-sm px-1.5 py-0.5 h-fit mt-0.5 flex-shrink-0 tabular-nums">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <p className="text-[12px] text-ink-2 leading-relaxed">{step}</p>
                </div>
              ))}
            </div>
          </Section>
        </div>

        {/* Right column */}
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-2">
            <div className="bg-surface-2 border border-border rounded-sm p-2.5 shadow-panel">
              <div className="flex items-center gap-1.5 mb-1">
                <DollarSign className="w-3 h-3 text-ink-4" />
                <span className="text-[9px] text-ink-5 uppercase tracking-wide font-semibold">Budget</span>
              </div>
              <p className="text-[11px] text-ink-2 leading-snug">{report.budgetEstimate}</p>
            </div>
            <div className="bg-surface-2 border border-border rounded-sm p-2.5 shadow-panel">
              <div className="flex items-center gap-1.5 mb-1">
                <Calendar className="w-3 h-3 text-ink-4" />
                <span className="text-[9px] text-ink-5 uppercase tracking-wide font-semibold">Timeline</span>
              </div>
              <p className="text-[11px] text-ink-2 leading-snug">{report.timeline}</p>
            </div>
          </div>

          <Section icon={AlertTriangle} title="Risks & Mitigation">
            <div className="space-y-2">
              {report.risksAndMitigation.map((risk, i) => (
                <div
                  key={i}
                  className="rounded-sm bg-surface-2 p-2.5 pl-3 border border-border border-l-2 border-l-[rgba(59,130,246,0.5)]"
                >
                  <p className="text-[11px] text-ink-2 leading-relaxed">{risk}</p>
                </div>
              ))}
            </div>
          </Section>

          <Section icon={TrendingUp} title="30-Day Plan">
            <p className="text-[12px] text-ink-2 leading-relaxed">{report.thirtyDayPlan}</p>
          </Section>

          <Section icon={TrendingUp} title="90-Day Projection">
            <p className="text-[12px] text-ink-2 leading-relaxed">{report.ninetyDayProjection}</p>
          </Section>

          {/* First action callout */}
          <div className="bg-surface-2 border border-border rounded-sm p-3 shadow-[inset_0_0_0_1px_rgba(59,130,246,0.12)]">
            <div className="text-[9px] font-mono font-medium uppercase tracking-[0.2em] text-brand mb-1.5">
              First action — 24h
            </div>
            <p className="text-[12px] text-ink-1 font-medium leading-relaxed">
              {report.firstActionToday}
            </p>
          </div>

          <Section icon={Lightbulb} title="Alternatives Considered">
            <div className="space-y-1.5">
              {report.alternativePaths.map((alt, i) => (
                <p key={i} className="text-[11px] text-ink-3 leading-relaxed pl-2 border-l border-border">
                  {alt}
                </p>
              ))}
            </div>
          </Section>
        </div>
      </div>
    </div>
  )
}
