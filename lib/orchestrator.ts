import Anthropic from '@anthropic-ai/sdk'
import type { AgentId, Domain, RoundPhase, StreamChunk, MissionReport } from '@/types'
import { getAgentsForDomain } from '@/lib/utils'
import { AGENT_SYSTEM_PROMPTS, buildRoundPrompt, buildFinalReportPrompt } from '@/lib/prompts/agents'

const client = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY!,
})

const SCORE_THRESHOLD = 7.5
const MAX_ROUNDS = 5

interface MessageHistory {
  agent: string
  content: string
}

interface RoundResult {
  scores: {
    practicality: number
    costRealism: number
    speed: number
    riskResilience: number
    innovation: number
    total: number
  }
  messages: MessageHistory[]
}

// ─── Stream a single agent turn ────────────────────────────────────────────────

async function* streamAgentTurn(
  agentId: AgentId,
  prompt: string,
  previousMessages: MessageHistory[]
): AsyncGenerator<StreamChunk> {
  const systemPrompt = AGENT_SYSTEM_PROMPTS[agentId]

  yield { type: 'agent_start', agentId }

  let fullContent = ''

  const stream = await client.messages.stream({
    model: 'claude-opus-4-6',
    max_tokens: 600,
    system: systemPrompt,
    messages: [{ role: 'user', content: prompt }],
  })

  for await (const chunk of stream) {
    if (
      chunk.type === 'content_block_delta' &&
      chunk.delta.type === 'text_delta'
    ) {
      fullContent += chunk.delta.text
      yield { type: 'agent_token', agentId, token: chunk.delta.text }
    }
  }

  yield { type: 'agent_done', agentId }

  return fullContent
}

// ─── Score a round's output ────────────────────────────────────────────────────

async function scoreRound(
  problem: string,
  roundMessages: MessageHistory[]
): Promise<RoundResult['scores']> {
  const prompt = `Rate this problem-solving round on a scale of 1-10 for each dimension.

Problem: "${problem}"

Round output:
${roundMessages.map(m => `[${m.agent}]: ${m.content}`).join('\n\n')}

Return ONLY JSON, no explanation:
{
  "practicality": 8,
  "costRealism": 7,
  "speed": 6,
  "riskResilience": 8,
  "innovation": 7
}`

  const response = await client.messages.create({
    model: 'claude-haiku-4-5-20251001',
    max_tokens: 200,
    messages: [{ role: 'user', content: prompt }],
  })

  try {
    const text = response.content[0].type === 'text' ? response.content[0].text : '{}'
    const parsed = JSON.parse(text)
    const total = Math.round(
      (parsed.practicality + parsed.costRealism + parsed.speed + parsed.riskResilience + parsed.innovation) / 5
    )
    return { ...parsed, total }
  } catch {
    return { practicality: 7, costRealism: 7, speed: 7, riskResilience: 7, innovation: 7, total: 7 }
  }
}

// ─── Main orchestration engine ─────────────────────────────────────────────────

export async function* orchestrateMission(
  problem: string,
  domain: Domain
): AsyncGenerator<StreamChunk> {
  const agentIds = getAgentsForDomain(domain)
  const allMessages: MessageHistory[] = []
  const phases: RoundPhase[] = ['analyze', 'propose', 'challenge', 'improve']

  let round = 0
  let shouldContinue = true

  while (shouldContinue && round < MAX_ROUNDS) {
    const phase = phases[Math.min(round, phases.length - 1)]
    const roundMessages: MessageHistory[] = []

    yield { type: 'round_start', round: round + 1, phase }

    // Run each agent for this round
    for (const agentId of agentIds) {
      const prompt = buildRoundPrompt(
        agentId,
        problem,
        domain,
        phase,
        round + 1,
        allMessages
      )

      let agentContent = ''

      for await (const chunk of streamAgentTurn(agentId, prompt, allMessages)) {
        if (chunk.type === 'agent_token' && chunk.token) {
          agentContent += chunk.token
        }
        yield chunk
      }

      const agentName = agentId.charAt(0).toUpperCase() + agentId.slice(1)
      roundMessages.push({ agent: agentName, content: agentContent })
      allMessages.push({ agent: agentName, content: agentContent })
    }

    // Score this round
    const scores = await scoreRound(problem, roundMessages)
    yield { type: 'round_done', round: round + 1, scores }

    round++

    // Check if we've reached acceptable quality
    if (scores.total >= SCORE_THRESHOLD && round >= 2) {
      shouldContinue = false
    }
  }

  // Generate final report
  yield { type: 'round_start', round: round + 1, phase: 'finalize' }

  const reportPrompt = buildFinalReportPrompt(problem, domain, allMessages)

  let reportJson = ''
  const reportStream = await client.messages.stream({
    model: 'claude-opus-4-6',
    max_tokens: 2000,
    messages: [{ role: 'user', content: reportPrompt }],
  })

  for await (const chunk of reportStream) {
    if (
      chunk.type === 'content_block_delta' &&
      chunk.delta.type === 'text_delta'
    ) {
      reportJson += chunk.delta.text
      yield { type: 'agent_token', agentId: 'alpha', token: chunk.delta.text }
    }
  }

  try {
    const report = JSON.parse(reportJson) as MissionReport
    yield { type: 'mission_complete', report }
  } catch {
    yield {
      type: 'error',
      error: 'Failed to generate final report. Please try again.',
    }
  }
}
