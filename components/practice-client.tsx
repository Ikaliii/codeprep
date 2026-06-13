'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import { ChevronLeft, ChevronRight, Mic, RotateCcw, Timer } from 'lucide-react'
import { questions } from '@/lib/data/questions'
import { difficultyLabel, difficultyStyles } from '@/lib/utils'

export function PracticeClient() {
  const [index, setIndex] = useState(0)
  const [promptIndex, setPromptIndex] = useState(0)
  const [seconds, setSeconds] = useState(0)
  const [running, setRunning] = useState(false)

  const question = questions[index]
  const prompt = question.oralPrompts[promptIndex]

  useEffect(() => {
    if (!running) return
    const interval = window.setInterval(() => setSeconds((value) => value + 1), 1000)
    return () => window.clearInterval(interval)
  }, [running])

  const formattedTime = `${Math.floor(seconds / 60)
    .toString()
    .padStart(2, '0')}:${(seconds % 60).toString().padStart(2, '0')}`

  const nextQuestion = () => {
    setIndex((value) => (value + 1) % questions.length)
    setPromptIndex(0)
    setSeconds(0)
    setRunning(false)
  }

  const prevQuestion = () => {
    setIndex((value) => (value - 1 + questions.length) % questions.length)
    setPromptIndex(0)
    setSeconds(0)
    setRunning(false)
  }

  const nextPrompt = () => {
    setPromptIndex((value) => (value + 1) % question.oralPrompts.length)
  }

  const resetTimer = () => {
    setSeconds(0)
    setRunning(false)
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
      <div className="rounded-2xl border border-border bg-card p-6 sm:p-8">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs uppercase tracking-wide text-muted-foreground">
            {question.company}
          </span>
          <span
            className={`rounded-full px-2.5 py-0.5 text-xs font-medium ring-1 ring-inset ${difficultyStyles(question.difficulty)}`}
          >
            {difficultyLabel(question.difficulty)}
          </span>
        </div>

        <h2 className="mt-4 text-2xl font-semibold">{question.title}</h2>
        <p className="mt-4 leading-relaxed text-muted-foreground">{question.description}</p>

        <div className="mt-8 rounded-2xl border border-primary/20 bg-primary/5 p-5">
          <div className="flex items-center gap-2 text-primary">
            <Mic className="size-4" />
            <p className="text-sm font-medium">Prompt oral #{promptIndex + 1}</p>
          </div>
          <p className="mt-3 text-lg leading-relaxed">{prompt}</p>
          <button
            type="button"
            onClick={nextPrompt}
            className="mt-4 text-sm text-muted-foreground hover:text-foreground"
          >
            Question suivante →
          </button>
        </div>

        <div className="mt-8 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={prevQuestion}
            className="inline-flex items-center gap-2 rounded-full border border-border px-4 py-2 text-sm hover:bg-muted"
          >
            <ChevronLeft className="size-4" />
            Précédente
          </button>
          <button
            type="button"
            onClick={nextQuestion}
            className="inline-flex items-center gap-2 rounded-full border border-border px-4 py-2 text-sm hover:bg-muted"
          >
            Suivante
            <ChevronRight className="size-4" />
          </button>
          <Link
            href={`/questions/${question.id}`}
            className="inline-flex items-center rounded-full bg-primary px-4 py-2 text-sm font-medium text-primary-foreground"
          >
            Voir la solution
          </Link>
        </div>
      </div>

      <aside className="space-y-4">
        <div className="rounded-2xl border border-border bg-card p-5">
          <div className="flex items-center gap-2 text-muted-foreground">
            <Timer className="size-4" />
            <span className="text-sm">Chronomètre oral</span>
          </div>
          <p className="mt-4 font-mono text-4xl">{formattedTime}</p>
          <div className="mt-4 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setRunning((value) => !value)}
              className="rounded-full bg-primary px-4 py-2 text-sm font-medium text-primary-foreground"
            >
              {running ? 'Pause' : 'Démarrer'}
            </button>
            <button
              type="button"
              onClick={resetTimer}
              className="inline-flex items-center gap-1 rounded-full border border-border px-4 py-2 text-sm hover:bg-muted"
            >
              <RotateCcw className="size-3.5" />
              Reset
            </button>
          </div>
          <p className="mt-4 text-xs leading-relaxed text-muted-foreground">
            Visez 15–20 minutes par problème : reformulation, approche, complexité, tests.
          </p>
        </div>

        <div className="rounded-2xl border border-border bg-card p-5">
          <p className="text-sm font-medium">Conseils</p>
          <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
            <li>• Reformulez le problème avec vos mots</li>
            <li>• Annoncez votre complexité avant de coder</li>
            <li>• Proposez des edge cases et des tests</li>
            <li>• Restez concis, structurez en étapes</li>
          </ul>
        </div>
      </aside>
    </div>
  )
}
