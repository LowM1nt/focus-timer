export interface DayStats {
  date: string // YYYY-MM-DD local
  focusSessions: number
  focusMinutes: number
}

export function todayKey(date = new Date()): string {
  const y = date.getFullYear()
  const m = String(date.getMonth() + 1).padStart(2, '0')
  const d = String(date.getDate()).padStart(2, '0')
  return `${y}-${m}-${d}`
}

export function emptyStats(date = new Date()): DayStats {
  return { date: todayKey(date), focusSessions: 0, focusMinutes: 0 }
}

/** Soma uma sessão de foco concluída às estatísticas do dia. */
export function recordFocusSession(stats: DayStats, focusMinutes: number): DayStats {
  return {
    ...stats,
    focusSessions: stats.focusSessions + 1,
    focusMinutes: stats.focusMinutes + focusMinutes,
  }
}

const STORAGE_KEY = 'focus-timer:stats'

export function loadStats(): DayStats {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return emptyStats()
    const parsed = JSON.parse(raw) as DayStats
    // Estatística de outro dia não vale para hoje: recomeça zerada.
    if (parsed.date !== todayKey()) return emptyStats()
    return parsed
  } catch {
    return emptyStats()
  }
}

export function saveStats(stats: DayStats): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(stats))
  } catch {
    // Armazenamento indisponível (modo privado etc.): o app segue sem persistir.
  }
}
