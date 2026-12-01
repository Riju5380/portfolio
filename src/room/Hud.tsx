import { Bed, ChevronLeft, ChevronRight, DoorOpen, Hand, LayoutList, Milestone, Monitor, MousePointerClick } from 'lucide-react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { site } from '../config/site'
import { PHASE_ICONS, useRoomPhase } from '../content/useRoomPhase'
import { STOPS, type StopId } from './layout'
import { actions, room, useRoom } from './store'
import { PHASE_COPY, formatClock } from './timeOfDay'

function StopIcon({ id, className }: { id: StopId; className?: string }) {
  const { phase } = useRoomPhase()
  const Icon = id === 'window' ? PHASE_ICONS[phase] : id === 'bed' ? Bed : id === 'wall' ? Milestone : id === 'desk' ? Monitor : DoorOpen
  return <Icon className={className} aria-hidden="true" strokeWidth={1.8} />
}

export function Hud({ onSimple }: { onSimple: () => void }) {
  const ready = useRoom((s) => s.ready)
  const focus = useRoom((s) => s.focus)
  const active = useRoom((s) => s.active)
  const welcomed = useRoom((s) => s.welcomed)
  const { now, phase, override } = useRoomPhase()
  const PhaseIcon = PHASE_ICONS[phase]
  const reduce = useReducedMotion()
  const stop = STOPS[active]

  return (
    <div className={`pointer-events-none fixed inset-0 z-20 transition-opacity duration-700 ${ready ? 'opacity-100' : 'opacity-0'}`}>
      {/* top bar */}
      <header className="flex items-start justify-between gap-3 p-3 sm:p-5">
        <button type="button" onClick={() => actions.focus('window')} className="glass pointer-events-auto flex items-center gap-3 rounded-full py-1.5 pr-4 pl-1.5 text-left">
          <span className="grid size-9 place-items-center rounded-full bg-amber font-display text-sm font-bold text-[#1c130b]">{site.wordmark}</span>
          <span className="leading-tight">
            <span className="block font-display text-sm font-semibold text-ink">{site.name}</span>
            <span className="block text-xs text-muted">{site.role}</span>
          </span>
        </button>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => actions.focus('window')}
            className="glass pointer-events-auto hidden items-center gap-2 rounded-full px-3.5 py-2.5 text-xs text-ink sm:flex"
            aria-label={`Room lighting: ${PHASE_COPY[phase].label}${override ? ' (preview)' : `, your time ${formatClock(now)}`}. Open the window to change it.`}
          >
            <PhaseIcon className="size-4 text-amber" aria-hidden="true" />
            <span className="font-medium">{PHASE_COPY[phase].label}</span>
            <span className="text-muted">{override ? 'preview' : formatClock(now)}</span>
          </button>
          <button type="button" onClick={onSimple} className="glass pointer-events-auto flex items-center gap-2 rounded-full px-3.5 py-2.5 text-xs font-medium text-ink">
            <LayoutList className="size-4" aria-hidden="true" />
            Simple view
          </button>
        </div>
      </header>

      {/* bottom: welcome card / caption + room navigation */}
      <div className={`absolute inset-x-0 bottom-0 flex flex-col items-center gap-3 p-3 transition-opacity duration-300 sm:p-5 ${focus ? 'invisible opacity-0' : ''}`}>
        <AnimatePresence mode="wait">
          {ready && !welcomed && !focus ? (
            <motion.div
              key="welcome"
              initial={reduce ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0, transition: { delay: reduce ? 0 : 1.6, duration: 0.6 } }}
              exit={{ opacity: 0, y: 8, transition: { duration: 0.2 } }}
              className="glass pointer-events-auto w-full max-w-md rounded-3xl p-5"
              role="dialog"
              aria-label="Welcome"
            >
              <p className="label !text-amber">Knock knock</p>
              <h1 className="mt-2 font-display text-2xl font-semibold tracking-tight text-ink">{site.welcome.title}</h1>
              <p className="mt-2 text-sm leading-relaxed text-ink/85">{site.welcome.body}</p>
              <ul className="mt-4 flex flex-wrap gap-x-4 gap-y-1.5 text-xs text-muted">
                <li className="flex items-center gap-1.5">
                  <Hand className="size-3.5" aria-hidden="true" /> Scroll, swipe or drag to turn
                </li>
                <li className="flex items-center gap-1.5">
                  <MousePointerClick className="size-3.5" aria-hidden="true" /> Click anything that glows
                </li>
              </ul>
              <div className="mt-5 flex flex-wrap gap-2">
                <button type="button" className="btn btn-primary" onClick={() => room.set({ welcomed: true })}>
                  Look around
                </button>
                <button type="button" className="btn btn-ghost" onClick={() => actions.focus('desk')}>
                  Show me the projects
                </button>
              </div>
            </motion.div>
          ) : ready && !focus ? (
            <motion.div
              key={`cap-${stop.id}`}
              initial={reduce ? false : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, transition: { duration: 0.12 } }}
              className="glass pointer-events-auto flex max-w-full items-center gap-3 rounded-full py-1.5 pr-1.5 pl-4"
            >
              <p className="min-w-0 truncate text-sm text-ink/90">
                <span className="font-semibold text-ink">{stop.label}</span>
                <span className="text-muted"> · {stop.caption}</span>
              </p>
              <button type="button" onClick={() => actions.focus(stop.id)} className="btn btn-primary shrink-0 !px-4 !py-2 text-xs">
                Look closer
              </button>
            </motion.div>
          ) : null}
        </AnimatePresence>

        <nav aria-label="Room" className="glass pointer-events-auto flex items-center gap-1 rounded-full p-1.5">
          <button type="button" className="icon-btn !size-9 border-transparent" onClick={() => actions.step(-1)} aria-label="Turn left">
            <ChevronLeft className="size-4" aria-hidden="true" />
          </button>
          {STOPS.map((s) => {
            const on = s.index === active
            return (
              <button
                key={s.id}
                type="button"
                onClick={() => actions.focus(s.id)}
                aria-current={on ? 'location' : undefined}
                className={`flex items-center gap-2 rounded-full px-3 py-2 text-xs font-medium transition-colors ${on ? 'bg-amber text-[#1c130b]' : 'text-ink/80 hover:bg-white/10 hover:text-ink'}`}
              >
                <StopIcon id={s.id} className="size-4" />
                <span className={on ? 'max-sm:sr-only' : 'sr-only lg:not-sr-only'}>{s.label}</span>
              </button>
            )
          })}
          <button type="button" className="icon-btn !size-9 border-transparent" onClick={() => actions.step(1)} aria-label="Turn right">
            <ChevronRight className="size-4" aria-hidden="true" />
          </button>
        </nav>
      </div>
    </div>
  )
}
