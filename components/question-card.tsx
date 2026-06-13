import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import type { Question } from '@/lib/types'
import { difficultyLabel, difficultyStyles } from '@/lib/utils'

interface QuestionCardProps {
  question: Question
}

export function QuestionCard({ question }: QuestionCardProps) {
  return (
    <Link
      href={`/questions/${question.id}`}
      className="group flex flex-col rounded-2xl border border-border bg-card p-5 transition hover:border-primary/40 hover:bg-card/80"
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
            {question.company}
          </p>
          <h3 className="mt-1 font-medium leading-snug group-hover:text-primary">
            {question.title}
          </h3>
        </div>
        <ArrowUpRight className="size-4 shrink-0 text-muted-foreground transition group-hover:text-primary" />
      </div>

      <p className="mt-3 line-clamp-2 text-sm text-muted-foreground">{question.description}</p>

      <div className="mt-4 flex flex-wrap gap-2">
        <span
          className={`rounded-full px-2.5 py-0.5 text-xs font-medium ring-1 ring-inset ${difficultyStyles(question.difficulty)}`}
        >
          {difficultyLabel(question.difficulty)}
        </span>
        {question.tags.slice(0, 2).map((tag) => (
          <span
            key={tag}
            className="rounded-full bg-muted px-2.5 py-0.5 text-xs text-muted-foreground"
          >
            {tag}
          </span>
        ))}
      </div>
    </Link>
  )
}
