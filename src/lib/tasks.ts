export interface Task {
  id: string
  title: string
  done: boolean
  focusSessions: number
  createdAt: number
}

export function createTask(title: string): Task | null {
  const trimmed = title.trim()
  if (!trimmed) return null
  return {
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    title: trimmed,
    done: false,
    focusSessions: 0,
    createdAt: Date.now(),
  }
}

export function addTask(tasks: Task[], title: string): Task[] {
  const task = createTask(title)
  return task ? [...tasks, task] : tasks
}

export function toggleTask(tasks: Task[], id: string): Task[] {
  return tasks.map((t) => (t.id === id ? { ...t, done: !t.done } : t))
}

export function removeTask(tasks: Task[], id: string): Task[] {
  return tasks.filter((t) => t.id !== id)
}

export function incrementTaskSessions(tasks: Task[], id: string | null): Task[] {
  if (!id) return tasks
  return tasks.map((t) =>
    t.id === id ? { ...t, focusSessions: t.focusSessions + 1 } : t,
  )
}

/** Tarefas pendentes primeiro, depois as concluídas; dentro de cada grupo, as mais antigas primeiro. */
export function sortTasks(tasks: Task[]): Task[] {
  return [...tasks].sort((a, b) => {
    if (a.done !== b.done) return a.done ? 1 : -1
    return a.createdAt - b.createdAt
  })
}
