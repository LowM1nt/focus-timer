import { useState } from 'react'
import { sortTasks, type Task } from '../lib/tasks'

interface TaskListProps {
  tasks: Task[]
  activeTaskId: string | null
  onAdd: (title: string) => void
  onToggle: (id: string) => void
  onRemove: (id: string) => void
  onSelect: (id: string | null) => void
}

export function TaskList({
  tasks,
  activeTaskId,
  onAdd,
  onToggle,
  onRemove,
  onSelect,
}: TaskListProps) {
  const [draft, setDraft] = useState('')

  function submit() {
    if (!draft.trim()) return
    onAdd(draft)
    setDraft('')
  }

  return (
    <section aria-label="Tarefas" className="tasks-card">
      <h2>Tarefas</h2>

      <div className="task-form">
        <input
          aria-label="Nova tarefa"
          placeholder="O que você vai focar agora?"
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') submit()
          }}
        />
        <button onClick={submit} className="btn btn-primary">
          Adicionar
        </button>
      </div>

      {tasks.length === 0 ? (
        <p className="empty">
          Nenhuma tarefa ainda. Adicione uma para associar às sessões de foco.
        </p>
      ) : (
        <ul>
          {sortTasks(tasks).map((task) => (
            <li key={task.id} className={`task-item${task.done ? ' done' : ''}`}>
              <input
                type="checkbox"
                aria-label={`Concluir ${task.title}`}
                checked={task.done}
                onChange={() => onToggle(task.id)}
              />
              <button
                className="task-title"
                onClick={() => onSelect(activeTaskId === task.id ? null : task.id)}
                aria-pressed={activeTaskId === task.id}
                title="Associar sessões de foco a esta tarefa"
              >
                <span className="task-name">{task.title}</span>
                {task.focusSessions > 0 && (
                  <span className="task-sessions">· {task.focusSessions} sessão(ões)</span>
                )}
                {activeTaskId === task.id && <span className="selo">em foco</span>}
              </button>
              <button
                className="task-remove"
                onClick={() => onRemove(task.id)}
                aria-label={`Remover ${task.title}`}
              >
                ×
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}
