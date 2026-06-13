import type { Category, Company, Difficulty, Question } from '@/lib/types'

export const questions: Question[] = [
  {
    id: 'two-sum-google',
    title: 'Paires avec somme cible',
    company: 'Google',
    difficulty: 'facile',
    category: 'tableaux',
    tags: ['hash map', 'tableau'],
    frequency: 'haute',
    description:
      'Étant donné un tableau d\'entiers `nums` et un entier `target`, retournez les indices des deux nombres tels que leur somme égale `target`. Vous pouvez supposer qu\'il existe exactement une solution et que vous ne pouvez pas utiliser le même élément deux fois.',
    examples: [
      'Entrée : nums = [2, 7, 11, 15], target = 9\nSortie : [0, 1]',
      'Entrée : nums = [3, 2, 4], target = 6\nSortie : [1, 2]',
    ],
    constraints: [
      '2 ≤ nums.length ≤ 10⁴',
      '-10⁹ ≤ nums[i], target ≤ 10⁹',
      'Une seule solution valide existe.',
    ],
    hints: [
      'Un parcours naïf en O(n²) compare chaque paire.',
      'Stockez les valeurs déjà vues dans une table de hachage pour un lookup O(1).',
    ],
    solutions: [
      {
        language: 'typescript',
        code: `function twoSum(nums: number[], target: number): number[] {
  const seen = new Map<number, number>()
  for (let i = 0; i < nums.length; i++) {
    const complement = target - nums[i]
    if (seen.has(complement)) return [seen.get(complement)!, i]
    seen.set(nums[i], i)
  }
  return []
}`,
        explanation:
          'Une passe unique : pour chaque élément, on cherche son complément dans la map. Complexité linéaire en temps et espace.',
      },
      {
        language: 'python',
        code: `def two_sum(nums: list[int], target: int) -> list[int]:
    seen = {}
    for i, num in enumerate(nums):
        complement = target - num
        if complement in seen:
            return [seen[complement], i]
        seen[num] = i
    return []`,
        explanation: 'Même approche hash map, idiomatique en Python avec enumerate.',
      },
    ],
    complexity: {
      time: 'O(n)',
      space: 'O(n)',
      explanation:
        'Chaque élément est inséré et consulté une fois dans la table de hachage.',
    },
    oralPrompts: [
      'Expliquez pourquoi la solution naïve O(n²) ne scale pas sur 10⁴ éléments.',
      'Comment gérez-vous le cas où plusieurs paires existent ?',
      'Pourquoi une map plutôt qu\'un tri + two pointers ici ?',
    ],
  },
  {
    id: 'lru-cache-amazon',
    title: 'Cache LRU',
    company: 'Amazon',
    difficulty: 'moyen',
    category: 'system-design',
    tags: ['design', 'hash map', 'liste chaînée'],
    frequency: 'haute',
    description:
      'Concevez une structure de données pour un cache Least Recently Used (LRU) avec `get(key)` et `put(key, value)` en O(1). Le cache a une capacité fixe : quand elle est dépassée, l\'élément le moins récemment utilisé est évincé.',
    examples: [
      'LRUCache(2) → put(1,1), put(2,2), get(1)→1, put(3,3) évince la clé 2',
    ],
    constraints: ['1 ≤ capacity ≤ 3000', 'Au plus 2×10⁵ opérations get/put'],
    hints: [
      'Combinez une HashMap (accès O(1)) et une liste doublement chaînée (ordre d\'usage).',
      'Les nœuds récemment utilisés vont en tête ; l\'éviction se fait en queue.',
    ],
    solutions: [
      {
        language: 'typescript',
        code: `class LRUCache {
  private capacity: number
  private map = new Map<number, number>()

  constructor(capacity: number) {
    this.capacity = capacity
  }

  get(key: number): number {
    if (!this.map.has(key)) return -1
    const value = this.map.get(key)!
    this.map.delete(key)
    this.map.set(key, value)
    return value
  }

  put(key: number, value: number): void {
    if (this.map.has(key)) this.map.delete(key)
    this.map.set(key, value)
    if (this.map.size > this.capacity) {
      const oldest = this.map.keys().next().value
      this.map.delete(oldest)
    }
  }
}`,
        explanation:
          'En JS moderne, Map préserve l\'ordre d\'insertion — on simule le LRU en déplaçant les clés accédées.',
      },
    ],
    complexity: {
      time: 'O(1) par opération',
      space: 'O(capacity)',
      explanation: 'La map et la liste ne dépassent jamais la capacité du cache.',
    },
    oralPrompts: [
      'Décrivez l\'architecture get/put étape par étape à l\'oral.',
      'Comment testeriez-vous les cas limites (capacity = 1) ?',
      'Quelle alternative en production (Redis, Memcached) ?',
    ],
  },
  {
    id: 'merge-intervals-meta',
    title: 'Fusion de plages horaires',
    company: 'Meta',
    difficulty: 'moyen',
    category: 'tableaux',
    tags: ['tri', 'intervalles'],
    frequency: 'haute',
    description:
      'Étant donné un tableau d\'intervalles `[start, end]`, fusionnez tous les intervalles qui se chevauchent et retournez le résultat.',
    examples: [
      'Entrée : [[1,3],[2,6],[8,10],[15,18]]\nSortie : [[1,6],[8,10],[15,18]]',
    ],
    constraints: ['1 ≤ intervals.length ≤ 10⁴', 'intervals[i].length === 2'],
    hints: [
      'Triez d\'abord par borne de début.',
      'Comparez le dernier intervalle fusionné avec le suivant.',
    ],
    solutions: [
      {
        language: 'python',
        code: `def merge(intervals: list[list[int]]) -> list[list[int]]:
    intervals.sort(key=lambda x: x[0])
    merged = [intervals[0]]
    for start, end in intervals[1:]:
        last_end = merged[-1][1]
        if start <= last_end:
            merged[-1][1] = max(last_end, end)
        else:
            merged.append([start, end])
    return merged`,
        explanation: 'Tri O(n log n) puis fusion linéaire en parcourant les intervalles triés.',
      },
    ],
    complexity: {
      time: 'O(n log n)',
      space: 'O(n)',
      explanation: 'Le tri domine ; la fusion utilise un tableau de sortie.',
    },
    oralPrompts: [
      'Pourquoi le tri par début suffit-il pour détecter les chevauchements ?',
      'Complexité si les intervalles arrivent en streaming ?',
    ],
  },
  {
    id: 'rate-limiter-datadog',
    title: 'Rate limiter par fenêtre glissante',
    company: 'Datadog',
    difficulty: 'difficile',
    category: 'system-design',
    tags: ['design', 'fenêtre glissante', 'infra'],
    frequency: 'moyenne',
    description:
      'Implémentez un rate limiter qui autorise au maximum `limit` requêtes par fenêtre de `windowMs` millisecondes pour chaque `clientId`. La méthode `allow(clientId, timestamp)` retourne true si la requête est acceptée.',
    examples: [
      'limit=3, windowMs=1000 → 3 allow consécutifs, le 4ᵉ dans la même seconde → false',
    ],
    constraints: ['Horloge monotone', 'Plusieurs clients en parallèle'],
    hints: [
      'Stockez les timestamps des requêtes acceptées par client.',
      'Purgez les timestamps hors fenêtre avant de compter.',
    ],
    solutions: [
      {
        language: 'typescript',
        code: `class SlidingWindowRateLimiter {
  private requests = new Map<string, number[]>()

  constructor(
    private limit: number,
    private windowMs: number,
  ) {}

  allow(clientId: string, timestamp: number): boolean {
    const windowStart = timestamp - this.windowMs
    const history = (this.requests.get(clientId) ?? []).filter(
      (t) => t > windowStart,
    )
    if (history.length >= this.limit) {
      this.requests.set(clientId, history)
      return false
    }
    history.push(timestamp)
    this.requests.set(clientId, history)
    return true
  }
}`,
        explanation:
          'Fenêtre glissante en mémoire — en prod, on utiliserait Redis avec TTL ou un token bucket.',
      },
    ],
    complexity: {
      time: 'O(k) par allow, k = requêtes dans la fenêtre',
      space: 'O(clients × limit)',
      explanation: 'Chaque client ne retient que les timestamps actifs.',
    },
    oralPrompts: [
      'Comparez fenêtre glissante vs token bucket vs leaky bucket.',
      'Comment distribuer ce limiter sur plusieurs nœuds ?',
    ],
  },
  {
    id: 'appointment-doctolib',
    title: 'Créneaux de rendez-vous disponibles',
    company: 'Doctolib',
    difficulty: 'moyen',
    category: 'tableaux',
    tags: ['intervalles', 'métier', 'healthtech'],
    frequency: 'haute',
    description:
      'Un praticien a des créneaux occupés et une durée de consultation fixe `duration`. Retournez tous les créneaux libres d\'au moins `duration` minutes dans la journée `[dayStart, dayEnd]`, triés chronologiquement.',
    examples: [
      'Occupés : [[9,10],[11,12:30]], duration=30, journée 8h-18h → [8:00-9:00], [10:00-11:00], [12:30-18:00]',
    ],
    constraints: ['Horaires en minutes depuis minuit', 'Occupés non chevauchants'],
    hints: [
      'Triez les créneaux occupés et parcourez les gaps.',
      'Convertissez les heures en minutes pour simplifier.',
    ],
    solutions: [
      {
        language: 'typescript',
        code: `function freeSlots(
  busy: [number, number][],
  dayStart: number,
  dayEnd: number,
  duration: number,
): [number, number][] {
  const sorted = [...busy].sort((a, b) => a[0] - b[0])
  const slots: [number, number][] = []
  let cursor = dayStart
  for (const [start, end] of sorted) {
    if (start - cursor >= duration) slots.push([cursor, start])
    cursor = Math.max(cursor, end)
  }
  if (dayEnd - cursor >= duration) slots.push([cursor, dayEnd])
  return slots
}`,
        explanation: 'Scan linéaire des gaps entre créneaux occupés — pattern classique en healthtech.',
      },
    ],
    complexity: {
      time: 'O(n log n)',
      space: 'O(n)',
      explanation: 'Tri des créneaux occupés puis parcours unique.',
    },
    oralPrompts: [
      'Comment modéliseriez-vous les fuseaux horaires et les pauses déjeuner ?',
      'Quels cas métier edge (urgences, dépassements) ?',
    ],
  },
  {
    id: 'vertical-order-google',
    title: 'Parcours vertical d\'un arbre binaire',
    company: 'Google',
    difficulty: 'moyen',
    category: 'arbres',
    tags: ['BFS', 'arbre binaire', 'hash map'],
    frequency: 'moyenne',
    description:
      'Retournez les valeurs d\'un arbre binaire regroupées par colonne verticale. La colonne d\'un nœud est 0 pour la racine, -1 pour le fils gauche, +1 pour le fils droit, etc.',
    examples: ['Arbre [3,9,20,null,null,15,7] → [[9],[3,15],[20],[7]]'],
    constraints: ['Au plus 100 nœuds', 'Valeurs uniques'],
    hints: [
      'Parcourez en BFS ou DFS en stockant (colonne, profondeur, valeur).',
      'Triez par colonne puis par profondeur.',
    ],
    solutions: [
      {
        language: 'python',
        code: `from collections import defaultdict, deque

def vertical_order(root):
    if not root:
        return []
    columns = defaultdict(list)
    queue = deque([(root, 0, 0)])
    while queue:
        node, col, depth = queue.popleft()
        columns[col].append((depth, node.val))
        if node.left:
            queue.append((node.left, col - 1, depth + 1))
        if node.right:
            queue.append((node.right, col + 1, depth + 1))
    return [
        [val for _, val in sorted(columns[c])]
        for c in sorted(columns)
    ]`,
        explanation: 'BFS avec coordonnées (col, depth) puis tri par colonne.',
      },
    ],
    complexity: {
      time: 'O(n log n)',
      space: 'O(n)',
      explanation: 'n nœuds visités ; tri des colonnes et profondeurs.',
    },
    oralPrompts: [
      'Pourquoi BFS plutôt que DFS ici ?',
      'Que se passe-t-il si deux nœuds partagent colonne et profondeur ?',
    ],
  },
  {
    id: 'subarray-sum-scaleup',
    title: 'Sous-tableaux de somme nulle',
    company: 'Scale-up FR',
    difficulty: 'moyen',
    category: 'tableaux',
    tags: ['préfixe', 'hash map'],
    frequency: 'moyenne',
    description:
      'Comptez le nombre de sous-tableaux contigus dont la somme est égale à `k`.',
    examples: ['nums = [1,1,1], k = 2 → 2 sous-tableaux'],
    constraints: ['1 ≤ nums.length ≤ 2×10⁴', 'Sommes préfixe peuvent déborder int32'],
    hints: [
      'Utilisez les sommes préfixe : sum(i..j) = prefix[j] - prefix[i-1].',
      'Comptez combien de préfixes antérieurs valent prefix[j] - k.',
    ],
    solutions: [
      {
        language: 'go',
        code: `func subarraySum(nums []int, k int) int {
    count := 0
    sum := 0
    freq := map[int]int{0: 1}
    for _, n := range nums {
        sum += n
        count += freq[sum-k]
        freq[sum]++
    }
    return count
}`,
        explanation: 'Map des fréquences de sommes préfixe — pattern très demandé en entretien.',
      },
    ],
    complexity: {
      time: 'O(n)',
      space: 'O(n)',
      explanation: 'Une passe avec map de fréquences.',
    },
    oralPrompts: [
      'Adaptez la solution si k = 0 (sous-tableaux de somme nulle).',
      'Différence avec two pointers quand nums ne contient que des positifs ?',
    ],
  },
  {
    id: 'longest-substring-meta',
    title: 'Plus longue sous-chaîne sans répétition',
    company: 'Meta',
    difficulty: 'moyen',
    category: 'strings',
    tags: ['fenêtre glissante', 'hash map'],
    frequency: 'haute',
    description:
      'Trouvez la longueur de la plus longue sous-chaîne sans caractère répété.',
    examples: ['"abcabcbb" → 3 ("abc")', '"bbbbb" → 1'],
    constraints: ['0 ≤ s.length ≤ 5×10⁴', 's contient lettres ASCII'],
    hints: [
      'Deux pointeurs : étendez la fenêtre tant qu\'il n\'y a pas de doublon.',
      'Stockez la dernière position de chaque caractère.',
    ],
    solutions: [
      {
        language: 'java',
        code: `public int lengthOfLongestSubstring(String s) {
    Map<Character, Integer> last = new HashMap<>();
    int best = 0, left = 0;
    for (int right = 0; right < s.length(); right++) {
        char c = s.charAt(right);
        if (last.containsKey(c)) {
            left = Math.max(left, last.get(c) + 1);
        }
        last.put(c, right);
        best = Math.max(best, right - left + 1);
    }
    return best;
}`,
        explanation: 'Fenêtre glissante avec repositionnement intelligent de left.',
      },
    ],
    complexity: {
      time: 'O(n)',
      space: 'O(min(n, alphabet))',
      explanation: 'Chaque caractère visité au plus deux fois.',
    },
    oralPrompts: [
      'Expliquez pourquoi left = max(left, ...) et pas simplement last[c] + 1.',
      'Version avec tableau de taille fixe 128 au lieu d\'une HashMap ?',
    ],
  },
]

export const companies: Company[] = [
  'Google',
  'Amazon',
  'Meta',
  'Datadog',
  'Doctolib',
  'Scale-up FR',
]

export const categories: { value: Category; label: string }[] = [
  { value: 'tableaux', label: 'Tableaux' },
  { value: 'arbres', label: 'Arbres' },
  { value: 'graphes', label: 'Graphes' },
  { value: 'system-design', label: 'System design' },
  { value: 'strings', label: 'Chaînes' },
  { value: 'dp', label: 'Programmation dynamique' },
]

export const difficulties: Difficulty[] = ['facile', 'moyen', 'difficile']

export function getQuestionById(id: string): Question | undefined {
  return questions.find((q) => q.id === id)
}

export function getFeaturedQuestions(limit = 3): Question[] {
  return questions.filter((q) => q.frequency === 'haute').slice(0, limit)
}

export function getRelatedQuestions(currentId: string, limit = 3): Question[] {
  const current = getQuestionById(currentId)
  if (!current) return []

  return questions
    .filter((q) => q.id !== currentId)
    .sort((a, b) => {
      const score = (q: Question) =>
        (q.company === current.company ? 2 : 0) +
        (q.category === current.category ? 1 : 0)
      return score(b) - score(a)
    })
    .slice(0, limit)
}
