import { DURATIONS, PHASE_LABELS, formatTime, progress, type Phase } from '../lib/timer'

interface TimerDisplayProps {
  phase: Phase
  remainingSeconds: number
  running: boolean
  onToggle: () => void
  onReset: () => void
  onPhaseChange: (phase: Phase) => void
}

const PHASES: Phase[] = ['focus', 'shortBreak', 'longBreak']

export function TimerDisplay({
  phase,
  remainingSeconds,
  running,
  onToggle,
  onReset,
  onPhaseChange,
}: TimerDisplayProps) {
  const total = DURATIONS[phase]
  const pct = Math.round(progress(total - remainingSeconds, total) * 100)

  return (
    <section aria-label="Timer" className="timer-card">
      <div role="tablist" aria-label="Tipo de sessão" className="tabs">
        {PHASES.map((p) => (
          <button
            key={p}
            role="tab"
            aria-selected={phase === p}
            onClick={() => onPhaseChange(p)}
          >
            {PHASE_LABELS[p]}
          </button>
        ))}
      </div>

      <div aria-live="polite" aria-label="Tempo restante" className="time">
        <strong>{formatTime(remainingSeconds)}</strong>
      </div>

      <div
        role="progressbar"
        className="progress"
        aria-valuenow={pct}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label="Progresso da sessão"
      >
        <div style={{ width: `${pct}%` }} />
      </div>

      <div className="actions">
        <button onClick={onToggle} className="btn btn-primary">
          {running ? 'Pausar' : 'Começar'}
        </button>
        <button onClick={onReset} className="btn btn-secondary">
          Reiniciar
        </button>
      </div>
    </section>
  )
}
