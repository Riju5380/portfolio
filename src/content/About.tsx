import { site } from '../config/site'
import { room } from '../room/store'
import { PHASE_COPY, PHASE_PREVIEW_HOURS, formatClock, type Phase } from '../room/timeOfDay'
import { PHASE_ICONS, useRoomPhase } from './useRoomPhase'

export function AboutContent() {
  return (
    <div className="space-y-6">
      <div className="space-y-4 text-[0.95rem] leading-relaxed text-ink/90">
        {site.about.paragraphs.map((p) => (
          <p key={p}>{p}</p>
        ))}
      </div>
      <dl className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2">
        {site.about.facts.map((f) => (
          <div key={f.label} className="bg-bg-2/90 p-4">
            <dt className="label">{f.label}</dt>
            <dd className="mt-1.5 text-sm text-ink">{f.value}</dd>
          </div>
        ))}
      </dl>
    </div>
  )
}

/** Explains the window and lets the visitor preview other times of day. */
export function TimeControl() {
  const { now, own, phase, override } = useRoomPhase()
  const options: (Phase | null)[] = [null, 'dawn', 'day', 'sunset', 'night']
  return (
    <div className="rounded-2xl border border-line bg-bg-2/70 p-4">
      <p className="text-sm leading-relaxed text-ink/90">
        The light in this room follows <em>your</em> clock. It’s <strong className="font-semibold text-ink">{formatClock(now)}</strong> where you are, so it’s{' '}
        {PHASE_COPY[own].line}
      </p>
      <p className="label mt-4 mb-2">Try another time</p>
      <div className="flex flex-wrap gap-2" role="radiogroup" aria-label="Time of day in the room">
        {options.map((o) => {
          const Icon = o ? PHASE_ICONS[o] : PHASE_ICONS[own]
          const checked = override === o
          return (
            <button
              key={o ?? 'live'}
              type="button"
              role="radio"
              aria-checked={checked}
              onClick={() => room.set({ phaseOverride: o })}
              className={`chip transition-colors ${checked ? 'border-amber bg-amber/15 text-amber' : 'hover:border-amber/50'}`}
            >
              <Icon className="size-3.5" aria-hidden="true" />
              {o ? PHASE_COPY[o].label : 'My time'}
            </button>
          )
        })}
      </div>
      {phase !== own && (
        <p className="mt-3 text-xs text-muted">
          Previewing {PHASE_COPY[phase].label.toLowerCase()} ({formatClock(new Date(2000, 0, 1, Math.floor(PHASE_PREVIEW_HOURS[phase]), Math.round((PHASE_PREVIEW_HOURS[phase] % 1) * 60)))}).
        </p>
      )}
    </div>
  )
}
