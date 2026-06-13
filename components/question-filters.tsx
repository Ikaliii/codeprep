'use client'

import { Search } from 'lucide-react'
import type { Category, Company, Difficulty } from '@/lib/types'
import { categories, companies, difficulties } from '@/lib/data/questions'
import { difficultyLabel } from '@/lib/utils'

export interface QuestionFiltersState {
  search: string
  company: Company | 'all'
  difficulty: Difficulty | 'all'
  category: Category | 'all'
}

interface QuestionFiltersProps {
  filters: QuestionFiltersState
  onChange: (filters: QuestionFiltersState) => void
  resultCount: number
}

export function QuestionFilters({ filters, onChange, resultCount }: QuestionFiltersProps) {
  const update = (partial: Partial<QuestionFiltersState>) => {
    onChange({ ...filters, ...partial })
  }

  return (
    <div className="rounded-2xl border border-border bg-card p-5">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div className="relative max-w-md flex-1">
          <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <input
            type="search"
            placeholder="Rechercher une question, un tag..."
            value={filters.search}
            onChange={(event) => update({ search: event.target.value })}
            className="w-full rounded-xl border border-border bg-background py-2.5 pl-10 pr-4 text-sm outline-none ring-ring/40 focus:ring-2"
          />
        </div>
        <p className="text-sm text-muted-foreground">
          {resultCount} question{resultCount > 1 ? 's' : ''}
        </p>
      </div>

      <div className="mt-4 grid gap-3 sm:grid-cols-3">
        <label className="flex flex-col gap-1.5 text-sm">
          <span className="text-muted-foreground">Entreprise</span>
          <select
            value={filters.company}
            onChange={(event) =>
              update({ company: event.target.value as QuestionFiltersState['company'] })
            }
            className="rounded-xl border border-border bg-background px-3 py-2.5 outline-none focus:ring-2 focus:ring-ring/40"
          >
            <option value="all">Toutes</option>
            {companies.map((company) => (
              <option key={company} value={company}>
                {company}
              </option>
            ))}
          </select>
        </label>

        <label className="flex flex-col gap-1.5 text-sm">
          <span className="text-muted-foreground">Difficulté</span>
          <select
            value={filters.difficulty}
            onChange={(event) =>
              update({ difficulty: event.target.value as QuestionFiltersState['difficulty'] })
            }
            className="rounded-xl border border-border bg-background px-3 py-2.5 outline-none focus:ring-2 focus:ring-ring/40"
          >
            <option value="all">Toutes</option>
            {difficulties.map((difficulty) => (
              <option key={difficulty} value={difficulty}>
                {difficultyLabel(difficulty)}
              </option>
            ))}
          </select>
        </label>

        <label className="flex flex-col gap-1.5 text-sm">
          <span className="text-muted-foreground">Catégorie</span>
          <select
            value={filters.category}
            onChange={(event) =>
              update({ category: event.target.value as QuestionFiltersState['category'] })
            }
            className="rounded-xl border border-border bg-background px-3 py-2.5 outline-none focus:ring-2 focus:ring-ring/40"
          >
            <option value="all">Toutes</option>
            {categories.map((category) => (
              <option key={category.value} value={category.value}>
                {category.label}
              </option>
            ))}
          </select>
        </label>
      </div>
    </div>
  )
}

export function filterQuestions<T extends { title: string; tags: string[]; company: Company; difficulty: Difficulty; category: Category }>(
  items: T[],
  filters: QuestionFiltersState,
): T[] {
  const query = filters.search.trim().toLowerCase()

  return items.filter((item) => {
    if (filters.company !== 'all' && item.company !== filters.company) return false
    if (filters.difficulty !== 'all' && item.difficulty !== filters.difficulty) return false
    if (filters.category !== 'all' && item.category !== filters.category) return false
    if (!query) return true

    const haystack = [item.title, ...item.tags, item.company].join(' ').toLowerCase()
    return haystack.includes(query)
  })
}
