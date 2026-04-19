export type Domain =
  | 'personal'
  | 'business'
  | 'engineering'
  | 'medical'
  | 'city'
  | 'global'

export type AgentId =
  | 'alpha'
  | 'beta'
  | 'gamma'
  | 'delta'
  | 'psychology'
  | 'habit'
  | 'motivation'
  | 'growth'
  | 'finance'
  | 'marketing'
  | 'materials'
  | 'manufacturing'
  | 'cost'
  | 'biology'
  | 'clinical'
  | 'statistics'
  | 'infrastructure'
  | 'economics'
  | 'policy'
  | 'energy'
  | 'geopolitical'
  | 'systems'

export type AgentStatus = 'idle' | 'waiting' | 'thinking' | 'done'
export type RoundPhase = 'analyze' | 'propose' | 'challenge' | 'improve' | 'finalize'

export interface Agent {
  id: AgentId
  name: string
  shortName: string
  role: string
  description: string
  color: string
  bgColor: string
  status: AgentStatus
  domain?: Domain
}

export interface RoundScore {
  practicality: number
  costRealism: number
  speed: number
  riskResilience: number
  innovation: number
  total: number
}

export interface MissionMessage {
  id: string
  agentId: AgentId
  content: string
  timestamp: string
  round: number
  phase: RoundPhase
}

export interface MissionReport {
  problemSummary: string
  rootCauseAnalysis: string
  finalSolution: string
  whyItWorks: string
  stepByStepPlan: string[]
  budgetEstimate: string
  timeline: string
  risksAndMitigation: string[]
  firstActionToday: string
  thirtyDayPlan: string
  ninetyDayProjection: string
  confidenceScore: number
  alternativePaths: string[]
}

export interface Mission {
  id: string
  problem: string
  domain: Domain
  status: 'running' | 'complete' | 'failed'
  messages: MissionMessage[]
  scores: RoundScore[]
  report: MissionReport | null
}

export type StreamChunk =
  | { type: 'round_start'; round: number; phase: RoundPhase }
  | { type: 'agent_start'; agentId: AgentId }
  | { type: 'agent_token'; agentId: AgentId; token: string }
  | { type: 'agent_done'; agentId: AgentId }
  | { type: 'round_done'; round: number; scores: RoundScore }
  | { type: 'mission_complete'; report: MissionReport }
  | { type: 'error'; error: string }
  /** SSE sentinel from `/api/stream`; not passed to `processStreamChunk` */
  | { type: 'stream_done' }
