import type { Complexity } from '@/lib/types'

interface ComplexityPanelProps {
  complexity: Complexity
}

export function ComplexityPanel({ complexity }: ComplexityPanelProps) {
  return (
    <div className="rounded-2xl border border-border bg-card p-5">
      <h3 className="font-medium">Analyse de complexité</h3>
      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        <div className="rounded-xl bg-muted/50 p-4">
          <p className="text-xs uppercase tracking-wide text-muted-foreground">Temps</p>
          <p className="mt-1 font-mono text-lg text-primary">{complexity.time}</p>
        </div>
        <div className="rounded-xl bg-muted/50 p-4">
          <p className="text-xs uppercase tracking-wide text-muted-foreground">Espace</p>
          <p className="mt-1 font-mono text-lg text-primary">{complexity.space}</p>
        </div>
      </div>
      <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
        {complexity.explanation}
      </p>
    </div>
  )
}
