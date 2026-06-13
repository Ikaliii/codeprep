'use client'

import { useState } from 'react'
import type { Language, Solution } from '@/lib/types'
import { cn } from '@/lib/utils'

const languageLabels: Record<Language, string> = {
  typescript: 'TypeScript',
  python: 'Python',
  java: 'Java',
  go: 'Go',
}

interface CodeTabsProps {
  solutions: Solution[]
}

export function CodeTabs({ solutions }: CodeTabsProps) {
  const [activeIndex, setActiveIndex] = useState(0)
  const active = solutions[activeIndex]

  if (!active) return null

  return (
    <div className="overflow-hidden rounded-2xl border border-border bg-card">
      <div className="flex flex-wrap gap-1 border-b border-border bg-muted/40 p-2">
        {solutions.map((solution, index) => (
          <button
            key={`${solution.language}-${index}`}
            type="button"
            onClick={() => setActiveIndex(index)}
            className={cn(
              'rounded-lg px-3 py-1.5 text-sm transition',
              index === activeIndex
                ? 'bg-background text-foreground shadow-sm'
                : 'text-muted-foreground hover:text-foreground',
            )}
          >
            {languageLabels[solution.language]}
          </button>
        ))}
      </div>
      <pre className="overflow-x-auto p-4 font-mono text-sm leading-relaxed">
        <code>{active.code}</code>
      </pre>
      <div className="border-t border-border px-4 py-3 text-sm text-muted-foreground">
        {active.explanation}
      </div>
    </div>
  )
}
