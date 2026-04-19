import type { Domain } from '@/types'

interface DomainSignal {
  domain: Domain
  keywords: string[]
  weight: number
}

const SIGNALS: DomainSignal[] = [
  {
    domain: 'personal',
    keywords: [
      'lose weight', 'diet', 'fitness', 'exercise', 'learn', 'skill', 'habit',
      'discipline', 'productivity', 'income', 'salary', 'career', 'relationship',
      'anxiety', 'stress', 'sleep', 'mental health', 'confidence', 'motivation',
      'procrastination', 'focus', 'study', 'language', 'meditation',
    ],
    weight: 1,
  },
  {
    domain: 'business',
    keywords: [
      'startup', 'saas', 'revenue', 'mrr', 'arr', 'churn', 'retention',
      'customer', 'market', 'product', 'sales', 'marketing', 'b2b', 'b2c',
      'growth', 'fundraising', 'investor', 'enterprise', 'scaling', 'profit',
      'unit economics', 'cac', 'ltv', 'conversion', 'funnel', 'acquisition',
    ],
    weight: 1,
  },
  {
    domain: 'engineering',
    keywords: [
      'manufacturing', 'factory', 'production', 'materials', 'aircraft',
      'battery', 'engine', 'mechanical', 'electrical', 'circuit', 'sensor',
      'robot', 'automation', 'supply chain', 'logistics', 'industrial',
      'semiconductor', 'chip', 'hardware', 'infrastructure', 'construction',
    ],
    weight: 1,
  },
  {
    domain: 'medical',
    keywords: [
      'cancer', 'disease', 'treatment', 'diagnosis', 'drug', 'medicine',
      'hospital', 'patient', 'clinical', 'therapy', 'vaccine', 'virus',
      'bacteria', 'genome', 'biomarker', 'symptom', 'surgery', 'healthcare',
      'pharmaceutical', 'epidemic', 'pandemic', 'mental illness', 'dementia',
    ],
    weight: 1,
  },
  {
    domain: 'city',
    keywords: [
      'traffic', 'congestion', 'city', 'urban', 'housing', 'government',
      'policy', 'public transport', 'metro', 'municipality', 'zoning',
      'unemployment', 'poverty', 'crime', 'education system', 'public health',
      'water supply', 'waste management', 'smart city', 'election',
    ],
    weight: 1,
  },
  {
    domain: 'global',
    keywords: [
      'climate change', 'global warming', 'clean energy', 'solar', 'wind',
      'nuclear', 'carbon', 'emissions', 'food security', 'famine', 'drought',
      'mars', 'space', 'colonization', 'geopolitics', 'war', 'international',
      'ocean', 'biodiversity', 'deforestation', 'ai risk', 'existential',
    ],
    weight: 1,
  },
]

export function classifyDomain(problem: string): Domain {
  const lower = problem.toLowerCase()
  const scores: Record<Domain, number> = {
    personal: 0,
    business: 0,
    engineering: 0,
    medical: 0,
    city: 0,
    global: 0,
  }

  for (const signal of SIGNALS) {
    for (const keyword of signal.keywords) {
      if (lower.includes(keyword)) {
        scores[signal.domain] += signal.weight
      }
    }
  }

  // Return domain with highest score, default to 'business'
  let best: Domain = 'business'
  let bestScore = -1

  for (const [domain, score] of Object.entries(scores) as [Domain, number][]) {
    if (score > bestScore) {
      bestScore = score
      best = domain
    }
  }

  return best
}

export function extractMissionTitle(problem: string): string {
  // Take first sentence or up to 80 chars
  const firstSentence = problem.split(/[.!?]/)[0].trim()
  if (firstSentence.length <= 80) return firstSentence
  return firstSentence.slice(0, 77) + '…'
}
