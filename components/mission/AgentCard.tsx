'use client'

import { cn, AGENTS } from '@/lib/utils'
import type { AgentId, AgentStatus } from '@/types'

interface AgentCardProps {
  agentId: AgentId
  status: AgentStatus
  isStreaming?: boolean
}

export function AgentCard({ agentId, status, isStreaming }: AgentCardProps) {
  const agent = AGENTS[agentId]
  if (!agent) return null

  return (
    <div
      className={cn(
        'flex items-center gap-2.5 px-2.5 py-2 rounded-sm border transition-colors duration-200',
        status === 'idle' && 'border-transparent opacity-45',
        status === 'waiting' && 'border-border bg-surface-2/80',
        status === 'thinking' && 'border-brand/30 bg-brand-dim shadow-[inset_0_0_0_1px_rgba(59,130,246,0.12)]',
        status === 'done' && 'border-border bg-surface-2'
      )}
    >
      {/* Icon */}
      <div
        className="w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold font-mono flex-shrink-0 relative"
        style={{ background: agent.bgColor, color: agent.color }}
      >
        {agent.shortName}
        {/* Status dot */}
        <span
          className={cn(
            'status-dot absolute -bottom-0.5 -right-0.5 border border-surface-1',
            status
          )}
        />
      </div>

      {/* Meta */}
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-1.5">
          <span className="text-[11px] font-semibold text-ink-2 truncate">
            {agent.name}
          </span>
        </div>
        <div className="text-[9px] text-ink-4 truncate">{agent.role}</div>
      </div>

      {/* Thinking indicator */}
      {isStreaming && status === 'thinking' && (
        <div className="flex gap-0.5 flex-shrink-0">
          <span className="thinking-dot" />
          <span className="thinking-dot" />
          <span className="thinking-dot" />
        </div>
      )}
    </div>
  )
}
