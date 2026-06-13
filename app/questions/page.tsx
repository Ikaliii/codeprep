import type { Metadata } from 'next'
import { QuestionsClient } from '@/components/questions-client'

export const metadata: Metadata = {
  title: 'Banque de questions — CodePrep',
  description:
    'Parcourez les vraies questions d\'entretiens techniques filtrables par entreprise, difficulté et catégorie.',
}

export default function QuestionsPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
      <div className="max-w-2xl">
        <h1 className="text-3xl font-semibold tracking-tight">Banque de questions</h1>
        <p className="mt-3 text-muted-foreground">
          Filtrez par entreprise, difficulté ou catégorie. Chaque fiche inclut énoncé, indices,
          solutions multi-langages et analyse de complexité.
        </p>
      </div>
      <div className="mt-8">
        <QuestionsClient />
      </div>
    </div>
  )
}
