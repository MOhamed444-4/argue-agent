'use client'

import { useCallback, useRef } from 'react'
import { nanoid } from 'nanoid'
import { useMissionStore } from '@/store/missionStore'
import { classifyDomain } from '@/lib/agents/classifier'
import type { StreamChunk } from '@/types'
import toast from 'react-hot-toast'

export function useMissionStream() {
  const abortRef = useRef<AbortController | null>(null)
  const { startMission, processStreamChunk, resetActiveMission } = useMissionStore()

  const runMission = useCallback(
    async (problem: string) => {
      if (problem.trim().length < 10) {
        toast.error('Please describe your problem in more detail.')
        return null
      }

      // Cancel any in-flight stream
      abortRef.current?.abort()
      abortRef.current = new AbortController()

      const domain = classifyDomain(problem)
      const missionId = nanoid()

      startMission(problem, domain)

      try {
        const response = await fetch('/api/stream', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ problem, missionId }),
          signal: abortRef.current.signal,
        })

        if (!response.ok) {
          const err = await response.json()
          toast.error(err.error || 'Failed to start mission')
          resetActiveMission()
          return null
        }

        const reader = response.body?.getReader()
        const decoder = new TextDecoder()

        if (!reader) {
          toast.error('Stream not available')
          return null
        }

        let buffer = ''

        while (true) {
          const { done, value } = await reader.read()
          if (done) break

          buffer += decoder.decode(value, { stream: true })
          const lines = buffer.split('\n')
          buffer = lines.pop() ?? ''

          for (const line of lines) {
            if (!line.startsWith('data: ')) continue
            const raw = line.slice(6).trim()
            if (!raw || raw === '[DONE]') continue

            try {
              const chunk = JSON.parse(raw) as StreamChunk & { type: string }
              if (chunk.type === 'stream_done') break
              processStreamChunk(chunk)
            } catch {
              // malformed chunk, skip
            }
          }
        }

        return missionId
      } catch (err: unknown) {
        if (err instanceof Error && err.name === 'AbortError') return null
        console.error('Stream error:', err)
        toast.error('Mission failed. Please try again.')
        resetActiveMission()
        return null
      }
    },
    [startMission, processStreamChunk, resetActiveMission]
  )

  const cancelMission = useCallback(() => {
    abortRef.current?.abort()
    resetActiveMission()
  }, [resetActiveMission])

  return { runMission, cancelMission }
}
