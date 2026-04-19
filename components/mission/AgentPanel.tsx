'use client'

import { useMissionStore } from '@/store/missionStore'
import { AGENTS, DOMAIN_CONFIG, getAgentsForDomain } from '@/lib/utils'
import { AgentCard } from './AgentCard'
import type { AgentId } from '@/types'

export function AgentPanel() {
  const { activeMission, agents, streamingAgentId, isRunning, currentRound, currentPhase } =
    useMissionStore()

  const domain = activeMission?.domain ?? 'business'
  const activeAgentIds = activeMission ? getAgentsForDomain(domain) : []
  const domainCfg = DOMAIN_CONFIG[domain]

  const coreAgents: AgentId[] = ['alpha', 'beta', 'gamma', 'delta']
  const specialistAgents = activeAgentIds.filter((id) => !coreAgents.includes(id))

  return (
    <div className="w-52 flex-shrink-0 flex flex-col bg-surface-1 border-r border-border overflow-hidden shadow-[inset_-1px_0_0_rgba(255,255,255,0.03)]">
      {/* Header */}
      <div className="px-3 py-3 border-b border-border">
        <div className="text-[9px] font-mono font-medium uppercase tracking-[0.18em] text-ink-5 mb-1">
          Agent network
        </div>
        {activeMission ? (
          <div className="flex items-center gap-1.5">
            <span
              className={`text-[10px] font-bold uppercase tracking-wider ${domainCfg.textClass}`}
            >
              {domainCfg.label}
            </span>
            <span className="text-ink-5">·</span>
            <span className="text-[10px] text-ink-4 font-mono">
              {isRunning ? `Round ${currentRound}` : 'Complete'}
            </span>
          </div>
        ) : (
          <div className="text-[10px] text-ink-5">Awaiting mission</div>
        )}
      </div>

      {/* Phase indicator */}
      {isRunning && currentPhase && (
        <div className="px-3 py-2 border-b border-border bg-surface-2/60">
          <div className="flex items-center gap-2">
            <div className="flex gap-0.5">
              <span className="thinking-dot" />
              <span className="thinking-dot" />
              <span className="thinking-dot" />
            </div>
            <span className="text-[10px] text-ink-3 font-mono uppercase tracking-wide">
              {currentPhase}
            </span>
          </div>
        </div>
      )}

      {/* Agent lists */}
      <div className="flex-1 overflow-y-auto no-scrollbar p-2 space-y-3">
        {/* Core agents */}
        <div>
          <div className="px-1 pb-1">
            <span className="text-[9px] font-mono font-medium uppercase tracking-[0.16em] text-ink-5">
              Core
            </span>
          </div>
          <div className="space-y-1">
            {coreAgents.map((id) => (
              <AgentCard
                key={id}
                agentId={id}
                status={agents[id]?.status ?? (activeMission ? 'waiting' : 'idle')}
                isStreaming={streamingAgentId === id}
              />
            ))}
          </div>
        </div>

        {/* Specialist agents */}
        {specialistAgents.length > 0 && (
          <div>
            <div className="px-1 pb-1">
              <span className="text-[9px] font-mono font-medium uppercase tracking-[0.16em] text-ink-5">
                Specialists
              </span>
            </div>
            <div className="space-y-1">
              {specialistAgents.map((id) => (
                <AgentCard
                  key={id}
                  agentId={id}
                  status={agents[id]?.status ?? (activeMission ? 'waiting' : 'idle')}
                  isStreaming={streamingAgentId === id}
                />
              ))}
            </div>
          </div>
        )}

        {!activeMission && (
          <div className="px-2 py-4 text-center">
            <p className="text-[11px] text-ink-5 leading-relaxed">
              Submit a problem to activate the agent network
            </p>
          </div>
        )}
      </div>

      {/* Agent count */}
      {activeMission && (
        <div className="px-3 py-2 border-t border-border">
          <div className="text-[9px] text-ink-5 font-mono">
            {activeAgentIds.length} agents active
          </div>
        </div>
      )}
    </div>
  )
}
