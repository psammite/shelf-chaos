import type { Settings } from '../types/game'

const SCORE_KEY = 'cat-shelf-chaos:best-score'
const SETTINGS_KEY = 'cat-shelf-chaos:settings'
export const defaultSettings: Settings = { sound: true, music: false, shake: true, reducedMotion: false }

export function loadBestScore(storage: Pick<Storage, 'getItem'> = localStorage) {
  const value = Number(storage.getItem(SCORE_KEY) ?? 0)
  return Number.isFinite(value) && value > 0 ? Math.floor(value) : 0
}
export function saveBestScore(score: number, storage: Pick<Storage, 'getItem' | 'setItem'> = localStorage) {
  const best = Math.max(loadBestScore(storage), Math.max(0, Math.floor(score)))
  storage.setItem(SCORE_KEY, String(best)); return best
}
export function resetBestScore(storage: Pick<Storage, 'setItem'> = localStorage) { storage.setItem(SCORE_KEY, '0') }
export function loadSettings(storage: Pick<Storage, 'getItem'> = localStorage): Settings {
  try { return { ...defaultSettings, ...JSON.parse(storage.getItem(SETTINGS_KEY) ?? '{}') } } catch { return defaultSettings }
}
export function saveSettings(settings: Settings, storage: Pick<Storage, 'setItem'> = localStorage) { storage.setItem(SETTINGS_KEY, JSON.stringify(settings)) }

