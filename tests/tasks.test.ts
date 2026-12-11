import { describe, expect, it } from 'vitest'
import {
  addTask,
  createTask,
  incrementTaskSessions,
  removeTask,
  sortTasks,
  toggleTask,
  type Task,
} from '../src/lib/tasks'

function task(overrides: Partial<Task> = {}): Task {
  return {
    id: '1',
    title: 'Estudar React',
    done: false,
    focusSessions: 0,
    createdAt: 1000,
    ...overrides,
  }
}

describe('createTask', () => {
  it('rejeita título vazio ou só com espaços', () => {
    expect(createTask('')).toBeNull()
    expect(createTask('   ')).toBeNull()
  })

  it('remove espaços das bordas do título', () => {
    expect(createTask('  Estudar  ')?.title).toBe('Estudar')
  })
})

describe('addTask / toggleTask / removeTask', () => {
  it('adiciona sem apagar as existentes', () => {
    const list = addTask([task()], 'Revisar testes')
    expect(list).toHaveLength(2)
    expect(list[1].title).toBe('Revisar testes')
  })

  it('não adiciona título vazio', () => {
    expect(addTask([task()], '  ')).toHaveLength(1)
  })

  it('alterna o estado de concluída', () => {
    const toggled = toggleTask([task()], '1')
    expect(toggled[0].done).toBe(true)
    expect(toggleTask(toggled, '1')[0].done).toBe(false)
  })

  it('remove só a tarefa pedida', () => {
    const list = removeTask([task(), task({ id: '2', title: 'Outra' })], '1')
    expect(list).toHaveLength(1)
    expect(list[0].id).toBe('2')
  })
})

describe('incrementTaskSessions', () => {
  it('soma 1 sessão só na tarefa ativa', () => {
    const list = incrementTaskSessions([task(), task({ id: '2' })], '2')
    expect(list[0].focusSessions).toBe(0)
    expect(list[1].focusSessions).toBe(1)
  })

  it('não muda nada sem tarefa ativa', () => {
    expect(incrementTaskSessions([task()], null)).toEqual([task()])
  })
})

describe('sortTasks', () => {
  it('pendentes antes das concluídas, mais antigas primeiro', () => {
    const done = task({ id: 'a', done: true, createdAt: 100 })
    const newer = task({ id: 'b', createdAt: 300 })
    const older = task({ id: 'c', createdAt: 200 })
    const sorted = sortTasks([done, newer, older])
    expect(sorted.map((t) => t.id)).toEqual(['c', 'b', 'a'])
  })
})
