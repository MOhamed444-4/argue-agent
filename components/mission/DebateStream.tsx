'use client'

import { useEffect, useRef } from 'react'
import { useMissionStore } from '@/store/missionStore'
import { AGENTS, PHASE_LABELS, cn } from '@/lib/utils'
import { Badge } from '@/components/ui/index'
import type { MissionMessage, RoundPhase } from '@/types'

function RoundDivider({ round, phase }: { round: number; phase: RoundPhase }) {
  return (
    <div className="flex items-center gap-3 py-3">
      <div className="flex-1 h-px bg-border" />
      <div className="flex items-center gap-2 flex-shrink-0">
        <span className="text-[9px] font-mono font-medium uppercase tracking-[0.2em] text-ink-5">
          R{round}
        </span>
        <span
          className={cn(
            'text-[9px] font-mono uppercase tracking-[0.12em] px-2 py-0.5 rounded-sm border bg-surface-3 text-ink-3 border-border',
            phase === 'finalize' && 'border-brand/35 text-ink-1 bg-brand-dim'
          )}
        >
          {PHASE_LABELS[phase]}
        </span>
      </div>
      <div className="flex-1 h-px bg-border" />
    </div>
  )
}

function AgentMessage({ message }: { message: MissionMessage }) {
  const agent = AGENTS[message.agentId]
  if (!agent) return null

  return (
    <div className="flex gap-3 animate-slide-up py-1">
      {/* Agent icon */}
      <div
        className="w-7 h-7 rounded-sm flex items-center justify-center text-[11px] font-semibold font-mono flex-shrink-0 mt-0.5 ring-1 ring-white/[0.06]"
        style={{ background: agent.bgColor, color: agent.color }}
      >
        {agent.shortName}
      </div>

      {/* Content */}
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 mb-1.5">
          <span className="text-[11px] font-semibold text-ink-1">{agent.name}</span>
          <span className="text-[9px] text-ink-5 uppercase tracking-wide">{agent.role}</span>
          <span className="text-[9px] text-ink-5 font-mono ml-auto">
            {new Date(message.timestamp).toLocaleTimeString([], {
              hour: '2-digit',
              minute: '2-digit',
              second: '2-digit',
            })}
          </span>
        </div>
        <div className="text-[12px] text-ink-2 leading-relaxed whitespace-pre-wrap">
          {message.content}
        </div>
      </div>
    </div>
  )
}

function StreamingMessage({
  agentId,
  content,
}: {
  agentId: string
  content: string
}) {
  const agent = AGENTS[agentId as keyof typeof AGENTS]
  if (!agent) return null

  return (
    <div className="flex gap-3">
      <div
        className="w-7 h-7 rounded-sm flex items-center justify-center text-[11px] font-semibold font-mono flex-shrink-0 mt-0.5 ring-1 ring-white/[0.06]"
        style={{ background: agent.bgColor, color: agent.color }}
      >
        {agent.shortName}
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 mb-1.5">
          <span className="text-[11px] font-semibold text-ink-1">{agent.name}</span>
          <div className="flex gap-0.5 ml-1">
            <span className="thinking-dot" />
            <span className="thinking-dot" />
            <span className="thinking-dot" />
          </div>
        </div>
        <div
          className={cn(
            'text-[12px] text-ink-2 leading-relaxed whitespace-pre-wrap',
            content && 'stream-cursor'
          )}
        >
          {content || ' '}
        </div>
      </div>
    </div>
  )
}

export function DebateStream() {
  const { activeMission, agents, streamingAgentId, isRunning } = useMissionStore()
  const bottomRef = useRef<HTMLDivElement>(null)

  // Auto-scroll to bottom
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [activeMission?.messages.length, agents])

  if (!activeMission) {
    return (
      <div className="flex-1 flex items-center justify-center px-6">
        <div className="text-center space-y-4 max-w-md">
          <div className="w-14 h-14 mx-auto rounded-sm border border-border bg-surface-2 flex items-center justify-center font-mono text-[10px] text-ink-4 tracking-widest">
            IDLE
          </div>
          <div>
            <p className="text-[13px] text-ink-2 font-medium tracking-tight">Awaiting mission directive</p>
            <p className="text-[11px] text-ink-5 mt-2 leading-relaxed">
              Enter objective below. Agents will analyze, contest assumptions, and produce an execution report.
            </p>
          </div>
        </div>
      </div>
    )
  }

  // Group messages by round
  const messagesByRound: Record<number, MissionMessage[]> = {}
  for (const msg of activeMission.messages) {
    if (!messagesByRound[msg.round]) messagesByRound[msg.round] = []
    messagesByRound[msg.round].push(msg)
  }
  const roundNumbers = Object.keys(messagesByRound).map(Number).sort()

  return (
    <div className="flex-1 overflow-y-auto p-5 space-y-1 bg-surface-0/40 min-w-0">
      {/* Mission header */}
      <div className="mb-5 pb-5 border-b border-border">
        <div className="flex items-center gap-2 mb-3">
          <Badge variant={activeMission.domain}>{activeMission.domain}</Badge>
          <Badge variant={activeMission.status}>{activeMission.status}</Badge>
        </div>
        <p className="text-[13px] font-medium text-ink-0 leading-snug tracking-tight">
          {activeMission.problem}
        </p>
      </div>

      {/* Rounds */}
      {roundNumbers.map((round) => (
        <div key={round} className="space-y-4">
          <RoundDivider
            round={round}
            phase={messagesByRound[round][0]?.phase ?? 'analyze'}
          />
          {messagesByRound[round].map((msg) => (
            <AgentMessage key={msg.id} message={msg} />
          ))}
        </div>
      ))}

      {/* Streaming message */}
      {isRunning && streamingAgentId && (
        <StreamingMessage
          agentId={streamingAgentId}
          content={agents[streamingAgentId]?.currentContent ?? ''}
        />
      )}

      <div ref={bottomRef} />
    </div>
  )
}
