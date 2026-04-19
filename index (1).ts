import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'
import { type Domain, type Agent, type AgentId, type RoundScore } from '@/types'

// ─── Tailwind class merging ────────────────────────────────────────────────────

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

// ─── Domain helpers ────────────────────────────────────────────────────────────

export const DOMAIN_CONFIG: Record<Domain, {
  label: string
  color: string
  bgClass: string
  textClass: string
  borderClass: string
  description: string
  icon: string
}> = {
  personal: {
    label: 'Personal',
    color: '#10b981',
    bgClass: 'bg-emerald-500/10',
    textClass: 'text-emerald-400',
    borderClass: 'border-emerald-500/20',
    description: 'Health, learning, income, discipline',
    icon: '◎',
  },
  business: {
    label: 'Business',
    color: '#3b82f6',
    bgClass: 'bg-blue-500/10',
    textClass: 'text-blue-400',
    borderClass: 'border-blue-500/20',
    description: 'Growth, churn, markets, operations',
    icon: '◈',
  },
  engineering: {
    label: 'Engineering',
    color: '#f59e0b',
    bgClass: 'bg-amber-500/10',
    textClass: 'text-amber-400',
    borderClass: 'border-amber-500/20',
    description: 'Manufacturing, materials, systems',
    icon: '◉',
  },
  medical: {
    label: 'Medical',
    color: '#ec4899',
    bgClass: 'bg-pink-500/10',
    textClass: 'text-pink-400',
    borderClass: 'border-pink-500/20',
    description: 'Research, treatment, diagnostics',
    icon: '◑',
  },
  city: {
    label: 'City / Gov',
    color: '#8b5cf6',
    bgClass: 'bg-violet-500/10',
    textClass: 'text-violet-400',
    borderClass: 'border-violet-500/20',
    description: 'Infrastructure, policy, economics',
    icon: '◐',
  },
  global: {
    label: 'Global',
    color: '#06b6d4',
    bgClass: 'bg-cyan-500/10',
    textClass: 'text-cyan-400',
    borderClass: 'border-cyan-500/20',
    description: 'Energy, climate, geopolitics',
    icon: '◍',
  },
}

// ─── Agent definitions ─────────────────────────────────────────────────────────

export const AGENTS: Record<AgentId, Omit<Agent, 'status'>> = {
  alpha: {
    id: 'alpha',
    name: 'Alpha',
    shortName: 'α',
    role: 'First Principles',
    description: 'Breaks problems into fundamentals. Physics-level reasoning.',
    color: '#60a5fa',
    bgColor: 'rgba(59,130,246,0.12)',
  },
  beta: {
    id: 'beta',
    name: 'Beta',
    shortName: 'β',
    role: 'Builder',
    description: 'Turns insights into systems and execution plans.',
    color: '#34d399',
    bgColor: 'rgba(16,185,129,0.12)',
  },
  gamma: {
    id: 'gamma',
    name: 'Gamma',
    shortName: 'γ',
    role: 'Critic',
    description: 'Attacks weak logic, exposes risks, kills bad ideas.',
    color: '#f87171',
    bgColor: 'rgba(239,68,68,0.12)',
  },
  delta: {
    id: 'delta',
    name: 'Delta',
    shortName: 'δ',
    role: 'Operator',
    description: 'Timeline, budget, resources, implementation.',
    color: '#fbbf24',
    bgColor: 'rgba(245,158,11,0.12)',
  },
  psychology: {
    id: 'psychology',
    name: 'Psych',
    shortName: 'Ψ',
    role: 'Psychology',
    description: 'Behavioral drivers, cognitive patterns, motivation.',
    color: '#a78bfa',
    bgColor: 'rgba(139,92,246,0.12)',
    domain: 'personal',
  },
  habit: {
    id: 'habit',
    name: 'Habit',
    shortName: 'H',
    role: 'Habit Design',
    description: 'Habit loops, streaks, environment design.',
    color: '#6ee7b7',
    bgColor: 'rgba(52,211,153,0.12)',
    domain: 'personal',
  },
  motivation: {
    id: 'motivation',
    name: 'Motivate',
    shortName: 'M',
    role: 'Motivation',
    description: 'Energy management, drive, purpose alignment.',
    color: '#fca5a5',
    bgColor: 'rgba(248,113,113,0.12)',
    domain: 'personal',
  },
  growth: {
    id: 'growth',
    name: 'Growth',
    shortName: 'G',
    role: 'Growth',
    description: 'Acquisition loops, virality, retention.',
    color: '#38bdf8',
    bgColor: 'rgba(56,189,248,0.12)',
    domain: 'business',
  },
  finance: {
    id: 'finance',
    name: 'Finance',
    shortName: 'F',
    role: 'Finance',
    description: 'Unit economics, runway, capital allocation.',
    color: '#86efac',
    bgColor: 'rgba(134,239,172,0.12)',
    domain: 'business',
  },
  marketing: {
    id: 'marketing',
    name: 'Market',
    shortName: 'Mk',
    role: 'Marketing',
    description: 'Positioning, channels, messaging, conversion.',
    color: '#fdba74',
    bgColor: 'rgba(251,146,60,0.12)',
    domain: 'business',
  },
  materials: {
    id: 'materials',
    name: 'Materials',
    shortName: 'Ma',
    role: 'Materials Science',
    description: 'Properties, costs, availability, alternatives.',
    color: '#cbd5e1',
    bgColor: 'rgba(148,163,184,0.12)',
    domain: 'engineering',
  },
  manufacturing: {
    id: 'manufacturing',
    name: 'Mfg',
    shortName: 'Mf',
    role: 'Manufacturing',
    description: 'Process optimization, throughput, quality.',
    color: '#fde68a',
    bgColor: 'rgba(253,230,138,0.12)',
    domain: 'engineering',
  },
  cost: {
    id: 'cost',
    name: 'Cost Eng',
    shortName: 'Ce',
    role: 'Cost Engineering',
    description: 'Cost modeling, value analysis, optimization.',
    color: '#6ee7b7',
    bgColor: 'rgba(110,231,183,0.12)',
    domain: 'engineering',
  },
  biology: {
    id: 'biology',
    name: 'Biology',
    shortName: 'Bi',
    role: 'Biology',
    description: 'Mechanisms, pathways, systems biology.',
    color: '#f9a8d4',
    bgColor: 'rgba(249,168,212,0.12)',
    domain: 'medical',
  },
  clinical: {
    id: 'clinical',
    name: 'Clinical',
    shortName: 'Cl',
    role: 'Clinical',
    description: 'Evidence-based medicine, trials, outcomes.',
    color: '#a5f3fc',
    bgColor: 'rgba(165,243,252,0.12)',
    domain: 'medical',
  },
  statistics: {
    id: 'statistics',
    name: 'Stats',
    shortName: 'St',
    role: 'Statistics',
    description: 'Significance, bias, epidemiology, data quality.',
    color: '#c4b5fd',
    bgColor: 'rgba(196,181,253,0.12)',
    domain: 'medical',
  },
  infrastructure: {
    id: 'infrastructure',
    name: 'Infra',
    shortName: 'In',
    role: 'Infrastructure',
    description: 'Physical systems, urban planning, logistics.',
    color: '#fca5a5',
    bgColor: 'rgba(252,165,165,0.12)',
    domain: 'city',
  },
  economics: {
    id: 'economics',
    name: 'Econ',
    shortName: 'Ec',
    role: 'Economics',
    description: 'Incentives, markets, externalities, models.',
    color: '#bbf7d0',
    bgColor: 'rgba(187,247,208,0.12)',
    domain: 'city',
  },
  policy: {
    id: 'policy',
    name: 'Policy',
    shortName: 'Po',
    role: 'Policy',
    description: 'Regulation, governance, political feasibility.',
    color: '#e9d5ff',
    bgColor: 'rgba(233,213,255,0.12)',
    domain: 'city',
  },
  energy: {
    id: 'energy',
    name: 'Energy',
    shortName: 'En',
    role: 'Energy Systems',
    description: 'Grids, storage, transition pathways.',
    color: '#fef08a',
    bgColor: 'rgba(254,240,138,0.12)',
    domain: 'global',
  },
  geopolitical: {
    id: 'geopolitical',
    name: 'Geo',
    shortName: 'Gp',
    role: 'Geopolitics',
    description: 'International dynamics, cooperation, conflict.',
    color: '#bfdbfe',
    bgColor: 'rgba(191,219,254,0.12)',
    domain: 'global',
  },
  systems: {
    id: 'systems',
    name: 'Systems',
    shortName: 'Sy',
    role: 'Systems Thinking',
    description: 'Feedback loops, leverage points, second-order effects.',
    color: '#99f6e4',
    bgColor: 'rgba(153,246,228,0.12)',
    domain: 'global',
  },
}

export function getAgentsForDomain(domain: Domain): AgentId[] {
  const core: AgentId[] = ['alpha', 'beta', 'gamma', 'delta']
  const domainMap: Record<Domain, AgentId[]> = {
    personal: ['psychology', 'habit', 'motivation'],
    business: ['growth', 'finance', 'marketing'],
    engineering: ['materials', 'manufacturing', 'cost'],
    medical: ['biology', 'clinical', 'statistics'],
    city: ['infrastructure', 'economics', 'policy'],
    global: ['energy', 'geopolitical', 'systems'],
  }
  return [...core, ...domainMap[domain]]
}

// ─── Score helpers ─────────────────────────────────────────────────────────────

export function calcTotalScore(scores: RoundScore): number {
  return Math.round(
    (scores.practicality + scores.costRealism + scores.speed + scores.riskResilience + scores.innovation) / 5
  )
}

export function scoreColor(score: number): string {
  if (score >= 8) return 'text-emerald-400'
  if (score >= 6) return 'text-amber-400'
  return 'text-red-400'
}

// ─── Formatters ────────────────────────────────────────────────────────────────

export function formatRelativeTime(date: Date): string {
  const now = new Date()
  const diff = now.getTime() - new Date(date).getTime()
  const mins = Math.floor(diff / 60000)
  const hours = Math.floor(diff / 3600000)
  const days = Math.floor(diff / 86400000)

  if (mins < 1) return 'just now'
  if (mins < 60) return `${mins}m ago`
  if (hours < 24) return `${hours}h ago`
  return `${days}d ago`
}

export function truncate(str: string, len: number): string {
  if (str.length <= len) return str
  return str.slice(0, len) + '…'
}

export const PHASE_LABELS: Record<string, string> = {
  analyze: 'Analysis',
  propose: 'Proposal',
  challenge: 'Challenge',
  improve: 'Refinement',
  finalize: 'Final Report',
}
