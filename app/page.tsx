'use client'

import { useState } from 'react'
import { AgentPanel } from '@/components/mission/AgentPanel'
import { DebateStream } from '@/components/mission/DebateStream'
import { ScorePanel } from '@/components/mission/ScorePanel'
import { MissionReport } from '@/components/mission/MissionReport'
import { useMissionStream } from '@/hooks/useMissionStream'
import { useMissionStore } from '@/store/missionStore'

export default function HomePage() {
  const [problem, setProblem] = useState('')
  const { runMission, cancelMission } = useMissionStream()
  const { isRunning } = useMissionStore()

  return (
    <main className="min-h-screen flex flex-col bg-grid text-ink-1">
      <header className="flex-shrink-0 border-b border-border bg-surface-1/95 backdrop-blur-md">
        <div className="max-w-[1800px] mx-auto px-5 py-3 flex items-end justify-between gap-6">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-ink-4 mb-1">
              Mission control
            </p>
            <h1 className="text-[15px] font-semibold tracking-tight text-ink-0">
              IMPOSSIBLE OS
            </h1>
            <p className="text-[11px] text-ink-4 mt-1 max-w-xl leading-relaxed">
              Multi-agent decision engine. Classified problem in; execution-grade synthesis out.
            </p>
          </div>
          <div className="hidden sm:block text-right font-mono text-[10px] text-ink-5 uppercase tracking-widest">
            Live session
          </div>
        </div>
      </header>

      <div className="flex-1 flex flex-col min-h-0 max-w-[1800px] w-full mx-auto">
        <section className="flex-1 flex min-h-0 border-x border-border">
          <AgentPanel />
          <DebateStream />
          <ScorePanel />
        </section>

        <section className="flex-shrink-0 border-t border-border bg-surface-1 shadow-accent-t">
          <div className="max-w-[1800px] mx-auto px-5 py-4">
            <div className="flex items-center gap-2 mb-2">
              <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-ink-5">
                Mission directive
              </span>
              <span className="h-px flex-1 bg-border max-w-[120px]" />
            </div>
            <div className="flex flex-col lg:flex-row gap-3">
              <textarea
                value={problem}
                onChange={(e) => setProblem(e.target.value)}
                placeholder="State the objective. Constraints, stakeholders, and success criteria improve output."
                className="flex-1 min-h-[88px] resize-y rounded-sm bg-surface-2 border border-border px-3 py-2.5 text-[13px] text-ink-1 placeholder:text-ink-5 outline-none focus:border-border-focus font-sans leading-relaxed"
              />
              <div className="flex lg:flex-col gap-2 lg:w-[140px] flex-shrink-0">
                <button
                  type="button"
                  onClick={() => runMission(problem)}
                  disabled={isRunning}
                  className="h-10 lg:flex-1 px-4 rounded-sm bg-brand text-[12px] font-semibold text-white tracking-wide disabled:opacity-45 disabled:cursor-not-allowed hover:bg-[#2563eb] transition-colors"
                >
                  {isRunning ? 'Executing…' : 'Execute'}
                </button>
                <button
                  type="button"
                  onClick={cancelMission}
                  disabled={!isRunning}
                  className="h-10 lg:flex-1 px-4 rounded-sm border border-border bg-surface-2 text-[12px] font-medium text-ink-2 tracking-wide disabled:opacity-35 disabled:cursor-not-allowed hover:border-border-strong hover:text-ink-1 transition-colors"
                >
                  Abort
                </button>
              </div>
            </div>
          </div>
        </section>

        <MissionReport />
      </div>
    </main>
  )
}
