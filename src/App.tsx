import { useEffect, useRef, useState } from 'react'
import { TimerDisplay } from './components/TimerDisplay'
import { TaskList } from './components/TaskList'
import { DURATIONS, nextPhase, type Phase } from './lib/timer'
import { addTask, incrementTaskSessions, removeTask, toggleTask, type Task } from './lib/tasks'
import { loadStats, recordFocusSession, saveStats } from './lib/stats'

const TASKS_KEY = 'focus-timer:tasks'

function loadTasks(): Task[] {
  try {
    const raw = localStorage.getItem(TASKS_KEY)
    return raw ? (JSON.parse(raw) as Task[]) : []
  } catch {
    return []
  }
}

export default function App() {
  const [phase, setPhase] = useState<Phase>('focus')
  const [remaining, setRemaining] = useState(DURATIONS.focus)
  const [running, setRunning] = useState(false)
  const [completedFocus, setCompletedFocus] = useState(0)
  const [tasks, setTasks] = useState<Task[]>(loadTasks)
  const [activeTaskId, setActiveTaskId] = useState<string | null>(null)
  const [stats, setStats] = useState(loadStats)
  const timerRef = useRef<number | null>(null)

  // Contagem regressiva: um tick por segundo.
  useEffect(() => {
    if (!running) return
    timerRef.current = window.setInterval(() => {
      setRemaining((prev) => Math.max(0, prev - 1))
    }, 1000)
    return () => {
      if (timerRef.current !== null) window.clearInterval(timerRef.current)
    }
  }, [running])

  // Quando o tempo zera: registra a sessão (se for foco) e avança de fase.
  useEffect(() => {
    if (remaining !== 0) return
    setRunning(false)
    if (phase === 'focus') {
      const nextStats = recordFocusSession(stats, DURATIONS.focus / 60)
      setStats(nextStats)
      saveStats(nextStats)
      setTasks((prev) => incrementTaskSessions(prev, activeTaskId))
      const completed = completedFocus + 1
      setCompletedFocus(completed)
      const next = nextPhase(phase, completed)
      setPhase(next)
      setRemaining(DURATIONS[next])
    } else {
      setPhase('focus')
      setRemaining(DURATIONS.focus)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [remaining])

  // Persiste as tarefas a cada mudança.
  useEffect(() => {
    try {
      localStorage.setItem(TASKS_KEY, JSON.stringify(tasks))
    } catch {
      // Segue sem persistir se o armazenamento estiver indisponível.
    }
  }, [tasks])

  function changePhase(next: Phase) {
    setRunning(false)
    setPhase(next)
    setRemaining(DURATIONS[next])
  }

  return (
    <main>
      <h1>Focus Timer</h1>
      <p className="intro">
        Pomodoro simples: 25 minutos de foco, 5 de pausa — a cada 4 focos, uma pausa longa
        de 15. Sem conta, sem servidor: tudo fica no seu navegador.
      </p>

      <TimerDisplay
        phase={phase}
        remainingSeconds={remaining}
        running={running}
        onToggle={() => setRunning((r) => !r)}
        onReset={() => {
          setRunning(false)
          setRemaining(DURATIONS[phase])
        }}
        onPhaseChange={changePhase}
      />

      <p className="stats">
        Hoje: <strong>{stats.focusSessions} sessão(ões) de foco</strong> ·{' '}
        {stats.focusMinutes} minuto(s) · {completedFocus} concluída(s) nesta visita
      </p>

      <TaskList
        tasks={tasks}
        activeTaskId={activeTaskId}
        onAdd={(title) => setTasks((prev) => addTask(prev, title))}
        onToggle={(id) => setTasks((prev) => toggleTask(prev, id))}
        onRemove={(id) => {
          setTasks((prev) => removeTask(prev, id))
          if (activeTaskId === id) setActiveTaskId(null)
        }}
        onSelect={setActiveTaskId}
      />
    </main>
  )
}
