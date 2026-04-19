'use client'

import { useMissionStore } from '@/store/missionStore'
import { ProgressBar } from '@/components/ui/index'
import { cn, scoreColor } from '@/lib/utils'

const SCORE_LABELS = [
  { key: 'practicality', label: 'Practicality' },
  { key: 'costRealism', label: 'Cost Realism' },
  { key: 'speed', label: 'Speed' },
  { key: 'riskResilience', label: 'Risk Resilience' },
  { key: 'innovation', label: 'Innovation' },
] as const

const RISK_LEVELS = [
  { max: 4, label: 'Critical', color: 'text-ink-2' },
  { max: 6, label: 'Elevated', color: 'text-ink-3' },
  { max: 8, label: 'Moderate', color: 'text-ink-4' },
  { max: 10, label: 'Contained', color: 'text-ink-5' },
]

function getRiskLevel(score: number) {
  return (
    RISK_LEVELS.find((r) => score <= r.max) ?? RISK_LEVELS[RISK_LEVELS.length - 1]
  )
}

export function ScorePanel() {
  const { activeMission, isRunning, currentRound } = useMissionStore()

  const latestScores = activeMission?.scores.at(-1)
  const report = activeMission?.report

  return (
    <div className="w-56 flex-shrink-0 flex flex-col bg-surface-1 border-l border-border overflow-hidden shadow-[inset_1px_0_0_rgba(255,255,255,0.03)]">
      {/* Header */}
      <div className="px-3 py-3 border-b border-border">
        <div className="text-[9px] font-mono font-medium uppercase tracking-[0.18em] text-ink-5">
          Telemetry
        </div>
      </div>

      <div className="flex-1 overflow-y-auto no-scrollbar">
        {/* Confidence Score */}
        <div className="p-3 border-b border-border">
          <div className="text-[9px] font-mono font-medium uppercase tracking-[0.16em] text-ink-5 mb-2">
            Confidence
          </div>
          <div className="flex items-end gap-2 mb-2">
            <span
              className={cn(
                'text-3xl font-bold font-mono leading-none',
                report
                  ? scoreColor(report.confidenceScore / 10)
                  : latestScores
                  ? scoreColor(latestScores.total)
                  : 'text-ink-5'
              )}
            >
              {report
                ? report.confidenceScore
                : latestScores
                ? latestScores.total * 10
                : '--'}
            </span>
            <span className="text-ink-4 text-xs mb-0.5">/100</span>
          </div>
          <ProgressBar
            value={
              report
                ? report.confidenceScore
                : latestScores
                ? latestScores.total * 10
                : 0
            }
            max={100}
            color={
              (report?.confidenceScore ?? (latestScores?.total ?? 0) * 10) >= 70
                ? 'accent'
                : 'muted'
            }
          />
        </div>

        {/* Round Scores */}
        {latestScores && (
          <div className="p-3 border-b border-border space-y-2.5">
            <div className="text-[9px] font-mono font-medium uppercase tracking-[0.16em] text-ink-5">
              Round {currentRound}
            </div>
            {SCORE_LABELS.map(({ key, label }) => {
              const val = latestScores[key]
              return (
                <div key={key}>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-[10px] text-ink-3">{label}</span>
                    <span
                      className={cn(
                        'text-[10px] font-bold font-mono',
                        scoreColor(val)
                      )}
                    >
                      {val}/10
                    </span>
                  </div>
                  <ProgressBar
                    value={val}
                    color={val >= 7 ? 'accent' : 'muted'}
                  />
                </div>
              )
            })}
          </div>
        )}

        {/* Risk Meter */}
        <div className="p-3 border-b border-border">
          <div className="text-[9px] font-mono font-medium uppercase tracking-[0.16em] text-ink-5 mb-2">
            Risk index
          </div>
          {latestScores ? (
            <>
              <div
                className={cn(
                  'text-[12px] font-medium mb-2 tracking-tight',
                  getRiskLevel(latestScores.riskResilience).color
                )}
              >
                {getRiskLevel(latestScores.riskResilience).label}
              </div>
              <div className="h-1 rounded-sm bg-surface-4 overflow-hidden">
                <div
                  className="h-full bg-brand/90 transition-all duration-700"
                  style={{ width: `${(latestScores.riskResilience / 10) * 100}%` }}
                />
              </div>
              <p className="text-[9px] font-mono text-ink-5 mt-1.5 tabular-nums">
                RS {latestScores.riskResilience.toFixed(1)} / 10
              </p>
            </>
          ) : (
            <div className="text-[11px] text-ink-5">No data yet</div>
          )}
        </div>

        {/* Final Report Summary */}
        {report && (
          <>
            <div className="p-3 border-b border-border">
              <div className="text-[9px] font-mono font-medium uppercase tracking-[0.16em] text-ink-5 mb-2">
                Timeline
              </div>
              <p className="text-[11px] text-ink-2 leading-relaxed">{report.timeline}</p>
            </div>

            <div className="p-3 border-b border-border">
              <div className="text-[9px] font-mono font-medium uppercase tracking-[0.16em] text-ink-5 mb-2">
                Budget
              </div>
              <p className="text-[11px] text-ink-2 leading-relaxed">{report.budgetEstimate}</p>
            </div>

            <div className="p-3">
              <div className="text-[9px] font-mono font-medium uppercase tracking-[0.16em] text-ink-5 mb-2">
                First action
              </div>
              <p className="text-[11px] text-ink-2 leading-relaxed">{report.firstActionToday}</p>
            </div>
          </>
        )}

        {/* Running state */}
        {isRunning && !latestScores && (
          <div className="p-4 text-center">
            <div className="flex justify-center gap-1 mb-2">
              <span className="thinking-dot" />
              <span className="thinking-dot" />
              <span className="thinking-dot" />
            </div>
            <p className="text-[11px] text-ink-5">Analyzing…</p>
          </div>
        )}
      </div>
    </div>
  )
}
