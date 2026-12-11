export type Phase = 'focus' | 'shortBreak' | 'longBreak'

export const DURATIONS: Record<Phase, number> = {
  focus: 25 * 60,
  shortBreak: 5 * 60,
  longBreak: 15 * 60,
}

export const PHASE_LABELS: Record<Phase, string> = {
  focus: 'Foco',
  shortBreak: 'Pausa curta',
  longBreak: 'Pausa longa',
}

/** Quantas sessões de foco seguidas disparam uma pausa longa. */
export const FOCUS_SESSIONS_BEFORE_LONG_BREAK = 4

/** Formata segundos como mm:ss (ex.: 1500 -> "25:00"). */
export function formatTime(totalSeconds: number): string {
  const safe = Math.max(0, Math.floor(totalSeconds))
  const minutes = Math.floor(safe / 60)
  const seconds = safe % 60
  return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`
}

/** Progresso de 0 a 1 de uma sessão. */
export function progress(elapsedSeconds: number, totalSeconds: number): number {
  if (totalSeconds <= 0) return 0
  return Math.min(1, Math.max(0, elapsedSeconds / totalSeconds))
}

/**
 * Decide a próxima fase quando uma sessão termina.
 * `completedFocus` é o total de sessões de foco já concluídas (incluindo a que acabou).
 */
export function nextPhase(current: Phase, completedFocus: number): Phase {
  if (current !== 'focus') return 'focus'
  return completedFocus > 0 && completedFocus % FOCUS_SESSIONS_BEFORE_LONG_BREAK === 0
    ? 'longBreak'
    : 'shortBreak'
}
