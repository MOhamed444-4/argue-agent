'use client'

import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { Toaster } from 'react-hot-toast'
import { useState } from 'react'
import type { ReactNode } from 'react'

export function Providers({ children }: { children: ReactNode }) {
  const [queryClient] = useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: { staleTime: 60 * 1000, retry: 1 },
        },
      })
  )

  return (
    <QueryClientProvider client={queryClient}>
      {children}
      <Toaster
        position="bottom-right"
        toastOptions={{
          style: {
            background: '#111214',
            color: '#e4e4e7',
            border: '1px solid rgba(255,255,255,0.08)',
            fontSize: '13px',
            borderRadius: '4px',
            boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.04)',
          },
          success: {
            iconTheme: { primary: '#3b82f6', secondary: '#111214' },
          },
          error: {
            iconTheme: { primary: '#a1a1aa', secondary: '#111214' },
          },
        }}
      />
    </QueryClientProvider>
  )
}
