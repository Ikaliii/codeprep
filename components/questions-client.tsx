'use client'

import { useMemo, useState } from 'react'
import { questions } from '@/lib/data/questions'
import { QuestionCard } from '@/components/question-card'
import {
  QuestionFilters,
  filterQuestions,
  type QuestionFiltersState,
} from '@/components/question-filters'

const initialFilters: QuestionFiltersState = {
  search: '',
  company: 'all',
  difficulty: 'all',
  category: 'all',
}

export function QuestionsClient() {
  const [filters, setFilters] = useState<QuestionFiltersState>(initialFilters)

  const filtered = useMemo(() => filterQuestions(questions, filters), [filters])

  return (
    <div className="space-y-6">
      <QuestionFilters
        filters={filters}
        onChange={setFilters}
        resultCount={filtered.length}
      />
      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-border p-10 text-center text-muted-foreground">
          Aucune question ne correspond à vos filtres.
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {filtered.map((question) => (
            <QuestionCard key={question.id} question={question} />
          ))}
        </div>
      )}
    </div>
  )
}
