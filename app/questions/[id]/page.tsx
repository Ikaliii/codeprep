import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft, Lightbulb, Mic } from 'lucide-react'
import { CodeTabs } from '@/components/code-tabs'
import { ComplexityPanel } from '@/components/complexity-panel'
import { QuestionCard } from '@/components/question-card'
import { getQuestionById, getRelatedQuestions, questions } from '@/lib/data/questions'
import { difficultyLabel, difficultyStyles } from '@/lib/utils'

interface QuestionPageProps {
  params: Promise<{ id: string }>
}

export async function generateStaticParams() {
  return questions.map((question) => ({ id: question.id }))
}

export async function generateMetadata({ params }: QuestionPageProps): Promise<Metadata> {
  const { id } = await params
  const question = getQuestionById(id)
  if (!question) return { title: 'Question introuvable' }

  return {
    title: `${question.title} — CodePrep`,
    description: question.description,
  }
}

export default async function QuestionDetailPage({ params }: QuestionPageProps) {
  const { id } = await params
  const question = getQuestionById(id)
  if (!question) notFound()

  const related = getRelatedQuestions(id)

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
      <Link
        href="/questions"
        className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft className="size-4" />
        Retour à la banque
      </Link>

      <header className="mt-6 max-w-3xl">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-full bg-muted px-3 py-1 text-xs font-medium">
            {question.company}
          </span>
          <span
            className={`rounded-full px-3 py-1 text-xs font-medium ring-1 ring-inset ${difficultyStyles(question.difficulty)}`}
          >
            {difficultyLabel(question.difficulty)}
          </span>
          {question.tags.map((tag) => (
            <span key={tag} className="rounded-full bg-muted/60 px-3 py-1 text-xs text-muted-foreground">
              {tag}
            </span>
          ))}
        </div>
        <h1 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">
          {question.title}
        </h1>
        <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
          {question.description}
        </p>
      </header>

      <div className="mt-10 grid gap-8 lg:grid-cols-[minmax(0,1fr)_320px]">
        <div className="space-y-8">
          <section className="rounded-2xl border border-border bg-card p-6">
            <h2 className="font-medium">Exemples</h2>
            <div className="mt-4 space-y-3">
              {question.examples.map((example) => (
                <pre
                  key={example}
                  className="overflow-x-auto rounded-xl bg-muted/50 p-4 font-mono text-sm leading-relaxed"
                >
                  {example}
                </pre>
              ))}
            </div>
          </section>

          <section className="rounded-2xl border border-border bg-card p-6">
            <h2 className="font-medium">Contraintes</h2>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-sm text-muted-foreground">
              {question.constraints.map((constraint) => (
                <li key={constraint}>{constraint}</li>
              ))}
            </ul>
          </section>

          <section>
            <h2 className="mb-4 font-medium">Solutions</h2>
            <CodeTabs solutions={question.solutions} />
          </section>

          <ComplexityPanel complexity={question.complexity} />
        </div>

        <aside className="space-y-4">
          <div className="rounded-2xl border border-border bg-card p-5">
            <div className="flex items-center gap-2">
              <Lightbulb className="size-4 text-amber-400" />
              <h2 className="font-medium">Indices</h2>
            </div>
            <ol className="mt-4 list-decimal space-y-3 pl-5 text-sm text-muted-foreground">
              {question.hints.map((hint) => (
                <li key={hint}>{hint}</li>
              ))}
            </ol>
          </div>

          <div className="rounded-2xl border border-primary/20 bg-primary/5 p-5">
            <div className="flex items-center gap-2 text-primary">
              <Mic className="size-4" />
              <h2 className="font-medium">Pratique orale</h2>
            </div>
            <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
              {question.oralPrompts.map((prompt) => (
                <li key={prompt}>• {prompt}</li>
              ))}
            </ul>
            <Link
              href="/practice"
              className="mt-4 inline-flex rounded-full bg-primary px-4 py-2 text-sm font-medium text-primary-foreground"
            >
              Mode entraînement
            </Link>
          </div>
        </aside>
      </div>

      {related.length > 0 && (
        <section className="mt-16">
          <h2 className="text-xl font-semibold">Questions similaires</h2>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {related.map((item) => (
              <QuestionCard key={item.id} question={item} />
            ))}
          </div>
        </section>
      )}
    </div>
  )
}
