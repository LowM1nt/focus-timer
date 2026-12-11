import { describe, expect, it } from 'vitest'
import { emptyStats, recordFocusSession, todayKey } from '../src/lib/stats'

describe('todayKey', () => {
  it('formata a data local como YYYY-MM-DD', () => {
    expect(todayKey(new Date(2026, 11, 11))).toBe('2026-12-11')
    expect(todayKey(new Date(2026, 0, 5))).toBe('2026-01-05')
  })
})

describe('recordFocusSession', () => {
  it('soma sessão e minutos sem apagar o resto', () => {
    const stats = emptyStats(new Date(2026, 11, 11))
    const next = recordFocusSession(stats, 25)
    expect(next.focusSessions).toBe(1)
    expect(next.focusMinutes).toBe(25)
    expect(next.date).toBe('2026-12-11')
    const again = recordFocusSession(next, 25)
    expect(again.focusSessions).toBe(2)
    expect(again.focusMinutes).toBe(50)
  })
})
