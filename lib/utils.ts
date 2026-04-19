import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'
import { type Domain, type Agent, type AgentId, type RoundScore } from '@/types'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export const DOMAIN_CONFIG: Record<
  Domain,
  {
    label: string
    color: string
    bgClass: string
    textClass: string
    borderClass: string
    description: string
    icon: string
  }
> = {
  personal: {
    label: 'Personal',
    color: '#a1a1aa',
    bgClass: 'bg-surface-3/90',
    textClass: 'text-ink-2',
    borderClass: 'border-white/[0.08]',
    description: 'Health, learning, income, discipline',
    icon: '◎',
  },
  business: {
    label: 'Business',
    color: '#a1a1aa',
    bgClass: 'bg-surface-3/90',
    textClass: 'text-ink-2',
    borderClass: 'border-white/[0.08]',
    description: 'Growth, churn, markets, operations',
    icon: '◈',
  },
  engineering: {
    label: 'Engineering',
    color: '#a1a1aa',
    bgClass: 'bg-surface-3/90',
    textClass: 'text-ink-2',
    borderClass: 'border-white/[0.08]',
    description: 'Manufacturing, materials, systems',
    icon: '◉',
  },
  medical: {
    label: 'Medical',
    color: '#a1a1aa',
    bgClass: 'bg-surface-3/90',
    textClass: 'text-ink-2',
    borderClass: 'border-white/[0.08]',
    description: 'Research, treatment, diagnostics',
    icon: '◑',
  },
  city: {
    label: 'City / Gov',
    color: '#a1a1aa',
    bgClass: 'bg-surface-3/90',
    textClass: 'text-ink-2',
    borderClass: 'border-white/[0.08]',
    description: 'Infrastructure, policy, economics',
    icon: '◐',
  },
  global: {
    label: 'Global',
    color: '#a1a1aa',
    bgClass: 'bg-surface-3/90',
    textClass: 'text-ink-2',
    borderClass: 'border-white/[0.08]',
    description: 'Energy, climate, geopolitics',
    icon: '◍',
  },
}

export const AGENTS: Record<AgentId, Omit<Agent, 'status'>> = {
  alpha: {
    id: 'alpha',
    name: 'Alpha',
    shortName: 'α',
    role: 'First Principles',
    description: 'Breaks problems into fundamentals. Physics-level reasoning.',
    color: '#f4f4f5',
    bgColor: 'rgba(59,130,246,0.16)',
  },
  beta: {
    id: 'beta',
    name: 'Beta',
    shortName: 'β',
    role: 'Builder',
    description: 'Turns insights into systems and execution plans.',
    color: '#e4e4e7',
    bgColor: 'rgba(255,255,255,0.06)',
  },
  gamma: {
    id: 'gamma',
    name: 'Gamma',
    shortName: 'γ',
    role: 'Critic',
    description: 'Attacks weak logic, exposes risks, kills bad ideas.',
    color: '#d4d4d8',
    bgColor: 'rgba(255,255,255,0.05)',
  },
  delta: {
    id: 'delta',
    name: 'Delta',
    shortName: 'δ',
    role: 'Operator',
    description: 'Timeline, budget, resources, implementation.',
    color: '#e4e4e7',
    bgColor: 'rgba(255,255,255,0.07)',
  },
  psychology: {
    id: 'psychology',
    name: 'Psych',
    shortName: 'Ψ',
    role: 'Psychology',
    description: 'Behavioral drivers, cognitive patterns, motivation.',
    color: '#a1a1aa',
    bgColor: 'rgba(255,255,255,0.045)',
    domain: 'personal',
  },
  habit: {
    id: 'habit',
    name: 'Habit',
    shortName: 'H',
    role: 'Habit Design',
    description: 'Habit loops, streaks, environment design.',
    color: '#a1a1aa',
    bgColor: 'rgba(255,255,255,0.045)',
    domain: 'personal',
  },
  motivation: {
    id: 'motivation',
    name: 'Motivate',
    shortName: 'M',
    role: 'Motivation',
    description: 'Energy management, drive, purpose alignment.',
    color: '#a1a1aa',
    bgColor: 'rgba(255,255,255,0.045)',
    domain: 'personal',
  },
  growth: {
    id: 'growth',
    name: 'Growth',
    shortName: 'G',
    role: 'Growth',
    description: 'Acquisition loops, virality, retention.',
    color: '#a1a1aa',
    bgColor: 'rgba(255,255,255,0.045)',
    domain: 'business',
  },
  finance: {
    id: 'finance',
    name: 'Finance',
    shortName: 'F',
    role: 'Finance',
    description: 'Unit economics, runway, capital allocation.',
    color: '#a1a1aa',
    bgColor: 'rgba(255,255,255,0.045)',
    domain: 'business',
  },
  marketing: {
    id: 'marketing',
    name: 'Market',
    shortName: 'Mk',
    role: 'Marketing',
    description: 'Positioning, channels, messaging, conversion.',
    color: '#a1a1aa',
    bgColor: 'rgba(255,255,255,0.045)',
    domain: 'business',
  },
  materials: {
    id: 'materials',
    name: 'Materials',
    shortName: 'Ma',
    role: 'Materials Science',
    description: 'Properties, costs, availability, alternatives.',
    color: '#a1a1aa',
    bgColor: 'rgba(255,255,255,0.045)',
    domain: 'engineering',
  },
  manufacturing: {
    id: 'manufacturing',
    name: 'Mfg',
    shortName: 'Mf',
    role: 'Manufacturing',
    description: 'Process optimization, throughput, quality.',
    color: '#a1a1aa',
    bgColor: 'rgba(255,255,255,0.045)',
    domain: 'engineering',
  },
  cost: {
    id: 'cost',
    name: 'Cost Eng',
    shortName: 'Ce',
    role: 'Cost Engineering',
    description: 'Cost modeling, value analysis, optimization.',
    color: '#a1a1aa',
    bgColor: 'rgba(255,255,255,0.045)',
    domain: 'engineering',
  },
  biology: {
    id: 'biology',
    name: 'Biology',
    shortName: 'Bi',
    role: 'Biology',
    description: 'Mechanisms, pathways, systems biology.',
    color: '#a1a1aa',
    bgColor: 'rgba(255,255,255,0.045)',
    domain: 'medical',
  },
  clinical: {
    id: 'clinical',
    name: 'Clinical',
    shortName: 'Cl',
    role: 'Clinical',
    description: 'Evidence-based medicine, trials, outcomes.',
    color: '#a1a1aa',
    bgColor: 'rgba(255,255,255,0.045)',
    domain: 'medical',
  },
  statistics: {
    id: 'statistics',
    name: 'Stats',
    shortName: 'St',
    role: 'Statistics',
    description: 'Significance, bias, epidemiology, data quality.',
    color: '#a1a1aa',
    bgColor: 'rgba(255,255,255,0.045)',
    domain: 'medical',
  },
  infrastructure: {
    id: 'infrastructure',
    name: 'Infra',
    shortName: 'In',
    role: 'Infrastructure',
    description: 'Physical systems, urban planning, logistics.',
    color: '#a1a1aa',
    bgColor: 'rgba(255,255,255,0.045)',
    domain: 'city',
  },
  economics: {
    id: 'economics',
    name: 'Econ',
    shortName: 'Ec',
    role: 'Economics',
    description: 'Incentives, markets, externalities, models.',
    color: '#a1a1aa',
    bgColor: 'rgba(255,255,255,0.045)',
    domain: 'city',
  },
  policy: {
    id: 'policy',
    name: 'Policy',
    shortName: 'Po',
    role: 'Policy',
    description: 'Regulation, governance, political feasibility.',
    color: '#a1a1aa',
    bgColor: 'rgba(255,255,255,0.045)',
    domain: 'city',
  },
  energy: {
    id: 'energy',
    name: 'Energy',
    shortName: 'En',
    role: 'Energy Systems',
    description: 'Grids, storage, transition pathways.',
    color: '#a1a1aa',
    bgColor: 'rgba(255,255,255,0.045)',
    domain: 'global',
  },
  geopolitical: {
    id: 'geopolitical',
    name: 'Geo',
    shortName: 'Gp',
    role: 'Geopolitics',
    description: 'International dynamics, cooperation, conflict.',
    color: '#a1a1aa',
    bgColor: 'rgba(255,255,255,0.045)',
    domain: 'global',
  },
  systems: {
    id: 'systems',
    name: 'Systems',
    shortName: 'Sy',
    role: 'Systems Thinking',
    description: 'Feedback loops, leverage points, second-order effects.',
    color: '#a1a1aa',
    bgColor: 'rgba(255,255,255,0.045)',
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

export function calcTotalScore(scores: RoundScore): number {
  return Math.round(
    (scores.practicality + scores.costRealism + scores.speed + scores.riskResilience + scores.innovation) / 5
  )
}

export function scoreColor(score: number): string {
  if (score >= 8) return 'text-ink-0'
  if (score >= 6) return 'text-ink-2'
  return 'text-ink-4'
}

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
