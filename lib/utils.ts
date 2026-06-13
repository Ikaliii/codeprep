import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'
import type { Difficulty } from '@/lib/types'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

const difficultyOrder: Record<Difficulty, number> = {
  facile: 1,
  moyen: 2,
  difficile: 3,
}

export function difficultyLabel(difficulty: Difficulty): string {
  const labels: Record<Difficulty, string> = {
    facile: 'Facile',
    moyen: 'Moyen',
    difficile: 'Difficile',
  }
  return labels[difficulty]
}

export function difficultyStyles(difficulty: Difficulty): string {
  const styles: Record<Difficulty, string> = {
    facile: 'bg-emerald/15 text-emerald ring-emerald/30',
    moyen: 'bg-amber-500/15 text-amber-400 ring-amber-500/30',
    difficile: 'bg-rose-500/15 text-rose-400 ring-rose-500/30',
  }
  return styles[difficulty]
}

export function compareDifficulty(a: Difficulty, b: Difficulty): number {
  return difficultyOrder[a] - difficultyOrder[b]
}

export function formatMinutes(minutes: number): string {
  const h = Math.floor(minutes / 60)
  const m = minutes % 60
  return `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}`
}
