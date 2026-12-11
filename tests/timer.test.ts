import { describe, expect, it } from 'vitest'
import { DURATIONS, formatTime, nextPhase, progress } from '../src/lib/timer'

describe('formatTime', () => {
  it('formata 25 minutos como 25:00', () => {
    expect(formatTime(1500)).toBe('25:00')
  })

  it('formata segundos com zero à esquerda', () => {
    expect(formatTime(65)).toBe('01:05')
    expect(formatTime(5)).toBe('00:05')
  })

  it('nunca devolve tempo negativo', () => {
    expect(formatTime(-30)).toBe('00:00')
  })
})

describe('progress', () => {
  it('retorna 0 no início e 1 no fim', () => {
    expect(progress(0, 1500)).toBe(0)
    expect(progress(1500, 1500)).toBe(1)
  })

  it('limita o valor entre 0 e 1', () => {
    expect(progress(2000, 1500)).toBe(1)
    expect(progress(-10, 1500)).toBe(0)
    expect(progress(10, 0)).toBe(0)
  })
})

describe('nextPhase', () => {
  it('após foco comum vem pausa curta', () => {
    expect(nextPhase('focus', 1)).toBe('shortBreak')
    expect(nextPhase('focus', 3)).toBe('shortBreak')
  })

  it('após o 4º foco vem pausa longa', () => {
    expect(nextPhase('focus', 4)).toBe('longBreak')
    expect(nextPhase('focus', 8)).toBe('longBreak')
  })

  it('após qualquer pausa volta o foco', () => {
    expect(nextPhase('shortBreak', 2)).toBe('focus')
    expect(nextPhase('longBreak', 4)).toBe('focus')
  })
})

describe('DURATIONS', () => {
  it('usa o padrão Pomodoro 25/5/15', () => {
    expect(DURATIONS.focus).toBe(25 * 60)
    expect(DURATIONS.shortBreak).toBe(5 * 60)
    expect(DURATIONS.longBreak).toBe(15 * 60)
  })
})
