export const CHAIN_WINDOW_MS = 2000
export function ratingFor(score: number) {
  if (score >= 7500) return 'Agent of Total Chaos'
  if (score >= 5000) return 'Household Disaster'
  if (score >= 2500) return 'Certified Menace'
  if (score >= 1000) return 'Minor Nuisance'
  return 'Suspiciously Well Behaved'
}
export class ScoringSystem {
  score = 0; multiplier = 1; bestCombo = 1; knocked = 0
  private lastEvent = -Infinity; private events = new Set<string>()
  award(id: string, points: number, now: number) {
    if (this.events.has(id)) return 0
    this.events.add(id)
    this.multiplier = now - this.lastEvent <= CHAIN_WINDOW_MS ? Math.min(5, this.multiplier + 1) : 1
    this.lastEvent = now; this.bestCombo = Math.max(this.bestCombo, this.multiplier)
    const amount = points * this.multiplier; this.score += amount; return amount
  }
  knock(id: string, now: number) { const amount = this.award(`knock:${id}`, 100, now); if (amount) this.knocked++; return amount }
  break(id: string, now: number) { return this.award(`break:${id}`, 150, now) }
  target(id: string, target: string, now: number) { return this.award(`target:${id}:${target}`, 300, now) }
  tick(now: number) { if (now - this.lastEvent > CHAIN_WINDOW_MS) this.multiplier = 1 }
}

