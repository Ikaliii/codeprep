import type { Metadata } from 'next'
import { PracticeClient } from '@/components/practice-client'

export const metadata: Metadata = {
  title: 'Pratique orale — CodePrep',
  description:
    'Entraînez-vous à expliquer vos solutions à voix haute avec des prompts d\'entretien réalistes.',
}

export default function PracticePage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
      <div className="max-w-2xl">
        <h1 className="text-3xl font-semibold tracking-tight">Pratique orale</h1>
        <p className="mt-3 text-muted-foreground">
          Simulez un entretien technique en français : chronométrez votre explication, enchaînez
          les prompts et vérifiez la solution quand vous êtes prêt.
        </p>
      </div>
      <div className="mt-8">
        <PracticeClient />
      </div>
    </div>
  )
}
