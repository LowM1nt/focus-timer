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
    <section aria-label="Timer">
      <div role="tablist" aria-label="Tipo de sessão">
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

      <div aria-live="polite" aria-label="Tempo restante">
        <strong>{formatTime(remainingSeconds)}</strong>
      </div>

      <div
        role="progressbar"
        aria-valuenow={pct}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label="Progresso da sessão"
      >
        <div style={{ width: `${pct}%` }} />
      </div>

      <div>
        <button onClick={onToggle}>{running ? 'Pausar' : 'Começar'}</button>
        <button onClick={onReset}>Reiniciar</button>
      </div>
    </section>
  )
}
