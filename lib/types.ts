export type Difficulty = 'facile' | 'moyen' | 'difficile'
export type Category =
  | 'tableaux'
  | 'arbres'
  | 'graphes'
  | 'system-design'
  | 'strings'
  | 'dp'

export type Company =
  | 'Google'
  | 'Amazon'
  | 'Meta'
  | 'Datadog'
  | 'Doctolib'
  | 'Scale-up FR'

export type Language = 'typescript' | 'python' | 'java' | 'go'

export interface Solution {
  language: Language
  code: string
  explanation: string
}

export interface Complexity {
  time: string
  space: string
  explanation: string
}

export interface Question {
  id: string
  title: string
  company: Company
  difficulty: Difficulty
  category: Category
  tags: string[]
  frequency: 'haute' | 'moyenne' | 'basse'
  description: string
  examples: string[]
  constraints: string[]
  hints: string[]
  solutions: Solution[]
  complexity: Complexity
  oralPrompts: string[]
}
