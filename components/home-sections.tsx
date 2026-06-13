import Link from 'next/link'
import { ArrowRight, Building2, Code, Mic, Sparkles } from 'lucide-react'
import { getFeaturedQuestions } from '@/lib/data/questions'
import { QuestionCard } from '@/components/question-card'

export function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-border">
      <div className="grid-bg pointer-events-none absolute inset-0" />
      <div className="relative mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28">
        <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card/60 px-3 py-1 text-xs text-muted-foreground">
          <Sparkles className="size-3.5 text-primary" />
          Vraies questions · Solutions FR · Pratique orale
        </div>

        <h1 className="mt-6 max-w-3xl text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">
          <span className="gradient-text">La banque de vraies questions</span>
          <span className="block text-foreground">d&apos;entretiens techniques</span>
        </h1>

        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">
          Entraînez-vous sur les questions exactes posées chez Google, Amazon, Meta, Datadog,
          Doctolib et les scale-ups françaises. Solutions multi-langages, analyses de complexité
          et entraînement à l&apos;oral.
        </p>

        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <Link
            href="/questions"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition hover:brightness-110"
          >
            Explorer la banque
            <ArrowRight className="size-4" />
          </Link>
          <Link
            href="/practice"
            className="inline-flex items-center justify-center gap-2 rounded-full border border-border bg-card px-6 py-3 text-sm font-medium transition hover:bg-muted"
          >
            <Mic className="size-4" />
            Pratique orale
          </Link>
        </div>

        <div className="mt-14 grid gap-4 sm:grid-cols-3">
          {[
            { icon: Building2, label: '6 entreprises', detail: 'FAANG + scale-ups FR' },
            { icon: Code, label: 'Multi-langages', detail: 'TS, Python, Java, Go' },
            { icon: Mic, label: 'Mode oral', detail: 'Prompts d\'entretien réalistes' },
          ].map((item) => (
            <div
              key={item.label}
              className="rounded-2xl border border-border bg-card/50 p-4 backdrop-blur-sm"
            >
              <item.icon className="size-5 text-primary" />
              <p className="mt-3 font-medium">{item.label}</p>
              <p className="mt-1 text-sm text-muted-foreground">{item.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export function FeaturedQuestions() {
  const featured = getFeaturedQuestions(3)

  return (
    <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
      <div className="flex items-end justify-between gap-4">
        <div>
          <h2 className="text-2xl font-semibold tracking-tight">Questions populaires</h2>
          <p className="mt-2 text-muted-foreground">
            Les sujets les plus fréquemment retournés en entretien.
          </p>
        </div>
        <Link href="/questions" className="hidden text-sm text-primary hover:underline sm:block">
          Voir tout →
        </Link>
      </div>
      <div className="mt-8 grid gap-4 md:grid-cols-3">
        {featured.map((question) => (
          <QuestionCard key={question.id} question={question} />
        ))}
      </div>
    </section>
  )
}

export function CompaniesSection() {
  const companies = ['Google', 'Amazon', 'Meta', 'Datadog', 'Doctolib', 'Scale-ups FR']

  return (
    <section className="border-y border-border bg-card/30">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <p className="text-center text-sm uppercase tracking-widest text-muted-foreground">
          Questions inspirées de
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          {companies.map((company) => (
            <span
              key={company}
              className="rounded-full border border-border bg-background px-4 py-2 text-sm font-medium"
            >
              {company}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}

export function FeaturesSection() {
  const features = [
    {
      title: 'Pas seulement du LeetCode',
      description:
        'Des problèmes contextualisés : rate limiting Datadog, créneaux Doctolib, design cache Amazon.',
    },
    {
      title: 'Solutions commentées',
      description:
        'Code en plusieurs langages avec explications en français et analyse de complexité détaillée.',
    },
    {
      title: 'Prêt pour l\'oral',
      description:
        'Prompts d\'entretien pour structurer votre réponse : approche, edge cases, trade-offs.',
    },
  ]

  return (
    <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
      <h2 className="text-2xl font-semibold tracking-tight">Pourquoi CodePrep ?</h2>
      <div className="mt-8 grid gap-4 md:grid-cols-3">
        {features.map((feature) => (
          <article
            key={feature.title}
            className="rounded-2xl border border-border bg-card p-6"
          >
            <h3 className="font-medium">{feature.title}</h3>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              {feature.description}
            </p>
          </article>
        ))}
      </div>
    </section>
  )
}

export function CtaSection() {
  return (
    <section className="mx-auto max-w-6xl px-4 pb-20 sm:px-6">
      <div className="rounded-3xl border border-primary/20 bg-gradient-to-br from-primary/10 via-card to-card p-8 sm:p-12">
        <h2 className="text-2xl font-semibold sm:text-3xl">Prêt pour votre prochain entretien ?</h2>
        <p className="mt-3 max-w-xl text-muted-foreground">
          Parcourez la banque, étudiez les solutions, puis entraînez-vous à expliquer votre
          raisonnement à voix haute.
        </p>
        <Link
          href="/questions"
          className="mt-8 inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground"
        >
          Accéder à la banque
          <ArrowRight className="size-4" />
        </Link>
      </div>
    </section>
  )
}
