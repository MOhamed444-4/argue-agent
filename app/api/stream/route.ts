import { NextResponse } from 'next/server'
import { orchestrateMission } from '@/lib/orchestrator'
import { classifyDomain } from '@/lib/agents/classifier'

export async function POST(req: Request) {
  if (!process.env.ANTHROPIC_API_KEY?.trim()) {
    return NextResponse.json(
      {
        error:
          'ANTHROPIC_API_KEY is not set. Add it to .env.local (see .env.example) and restart the dev server.',
      },
      { status: 503 }
    )
  }

  try {
    const body = await req.json()
    const problem = String(body?.problem ?? '').trim()

    if (problem.length < 10) {
      return NextResponse.json(
        { error: 'Problem must be at least 10 characters long.' },
        { status: 400 }
      )
    }

    const domain = classifyDomain(problem)

    const stream = new ReadableStream({
      async start(controller) {
        const encoder = new TextEncoder()
        try {
          for await (const chunk of orchestrateMission(problem, domain)) {
            controller.enqueue(encoder.encode(`data: ${JSON.stringify(chunk)}\n\n`))
          }
          controller.enqueue(encoder.encode('data: {"type":"stream_done"}\n\n'))
          controller.close()
        } catch (error) {
          controller.enqueue(
            encoder.encode(
              `data: ${JSON.stringify({ type: 'error', error: 'Mission orchestration failed.' })}\n\n`
            )
          )
          controller.close()
          console.error(error)
        }
      },
    })

    return new Response(stream, {
      headers: {
        'Content-Type': 'text/event-stream',
        'Cache-Control': 'no-cache, no-transform',
        Connection: 'keep-alive',
      },
    })
  } catch {
    return NextResponse.json({ error: 'Invalid request body.' }, { status: 400 })
  }
}
