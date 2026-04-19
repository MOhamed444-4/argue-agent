'use client'

import { create } from 'zustand'
import { nanoid } from 'nanoid'
import { AGENTS } from '@/lib/utils'
import type { AgentId, AgentStatus, Domain, Mission, RoundPhase, StreamChunk } from '@/types'

type AgentRuntime = Record<AgentId, { status: AgentStatus; currentContent: string }>

function makeInitialAgents(): AgentRuntime {
  const entries = Object.keys(AGENTS).map((id) => [
    id as AgentId,
    { status: 'idle' as AgentStatus, currentContent: '' },
  ])
  return Object.fromEntries(entries) as AgentRuntime
}

interface MissionState {
  activeMission: Mission | null
  agents: AgentRuntime
  streamingAgentId: AgentId | null
  isRunning: boolean
  currentRound: number
  currentPhase: RoundPhase | null
  startMission: (problem: string, domain: Domain) => void
  processStreamChunk: (chunk: StreamChunk) => void
  resetActiveMission: () => void
}

export const useMissionStore = create<MissionState>((set) => ({
  activeMission: null,
  agents: makeInitialAgents(),
  streamingAgentId: null,
  isRunning: false,
  currentRound: 0,
  currentPhase: null,
  startMission: (problem, domain) =>
    set({
      activeMission: {
        id: nanoid(),
        problem,
        domain,
        status: 'running',
        messages: [],
        scores: [],
        report: null,
      },
      agents: makeInitialAgents(),
      streamingAgentId: null,
      isRunning: true,
      currentRound: 0,
      currentPhase: null,
    }),
  processStreamChunk: (chunk) =>
    set((state) => {
      if (!state.activeMission) return state

      switch (chunk.type) {
        case 'round_start':
          return {
            ...state,
            currentRound: chunk.round,
            currentPhase: chunk.phase,
          }

        case 'agent_start':
          return {
            ...state,
            streamingAgentId: chunk.agentId,
            agents: {
              ...state.agents,
              [chunk.agentId]: { status: 'thinking', currentContent: '' },
            },
          }

        case 'agent_token': {
          const current = state.agents[chunk.agentId]?.currentContent ?? ''
          return {
            ...state,
            agents: {
              ...state.agents,
              [chunk.agentId]: {
                status: 'thinking',
                currentContent: `${current}${chunk.token}`,
              },
            },
          }
        }

        case 'agent_done': {
          const content = state.agents[chunk.agentId]?.currentContent ?? ''
          const nextMission = {
            ...state.activeMission,
            messages: [
              ...state.activeMission.messages,
              {
                id: nanoid(),
                agentId: chunk.agentId,
                content,
                timestamp: new Date().toISOString(),
                round: state.currentRound || 1,
                phase: state.currentPhase || 'analyze',
              },
            ],
          }

          return {
            ...state,
            activeMission: nextMission,
            streamingAgentId: null,
            agents: {
              ...state.agents,
              [chunk.agentId]: { status: 'done', currentContent: '' },
            },
          }
        }

        case 'round_done':
          return {
            ...state,
            activeMission: {
              ...state.activeMission,
              scores: [...state.activeMission.scores, chunk.scores],
            },
          }

        case 'mission_complete':
          return {
            ...state,
            isRunning: false,
            currentPhase: null,
            activeMission: {
              ...state.activeMission,
              status: 'complete',
              report: chunk.report,
            },
          }

        case 'error':
          return {
            ...state,
            isRunning: false,
            currentPhase: null,
            activeMission: {
              ...state.activeMission,
              status: 'failed',
            },
          }

        default:
          return state
      }
    }),
  resetActiveMission: () =>
    set({
      activeMission: null,
      agents: makeInitialAgents(),
      streamingAgentId: null,
      isRunning: false,
      currentRound: 0,
      currentPhase: null,
    }),
}))
