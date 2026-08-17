export type GameState = 'MENU' | 'COUNTDOWN' | 'PLAYING' | 'PAUSED' | 'RESULTS'
export type Settings = { sound: boolean; music: boolean; shake: boolean; reducedMotion: boolean }
export type GameResult = { score: number; bestCombo: number; knocked: number }

