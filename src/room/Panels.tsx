import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { useEffect, useRef, type ReactNode } from 'react'
import { projects } from '../config/projects'
import { site } from '../config/site'
import { AboutContent, TimeControl } from '../content/About'
import { ContactContent } from '../content/Contact'
import { DreamsContent } from '../content/Dreams'
import { JourneyContent } from '../content/Journey'
import { ProjectDetail, ProjectList, TOOLBOX_ID, Toolbox } from '../content/Projects'
import { useMediaQuery } from '../hooks/useMediaQuery'
import { STOPS, type StopId } from './layout'
import { actions, room, useRoom } from './store'

const PANELS: Record<Exclude<StopId, 'desk'>, { eyebrow: string; title: string; subtitle?: string; body: () => ReactNode }> = {
  window: {
    eyebrow: 'The window',
    title: site.about.title,
    subtitle: site.about.subtitle,
    body: () => (
      <div className="space-y-6">
        <AboutContent />
        <TimeControl />
      </div>
    ),
  },
  bed: { eyebrow: 'The bed', title: site.dreams.title, subtitle: 'Dreams and hobbies', body: () => <DreamsContent /> },
  wall: { eyebrow: 'The journey wall', title: 'The journey so far', subtitle: 'School, university and work', body: () => <JourneyContent /> },
  door: { eyebrow: 'The door', title: site.contact.title, subtitle: 'Before you go', body: () => <ContactContent /> },
}

export function Panels() {
  const focus = useRoom((s) => s.focus)
  return <AnimatePresence mode="wait">{focus === 'desk' ? <ProjectWindow key="desk" /> : focus ? <SidePanel key={focus} id={focus} /> : null}</AnimatePresence>
}

function PrevNext({ id }: { id: StopId }) {
  const i = STOPS.findIndex((s) => s.id === id)
  const prev = STOPS[(i + STOPS.length - 1) % STOPS.length]
  const next = STOPS[(i + 1) % STOPS.length]
  return (
    <div className="flex items-center justify-between gap-2 border-t border-line px-4 py-3 sm:px-6">
      <button type="button" className="btn btn-ghost !py-2 text-xs" onClick={() => actions.step(-1)}>
        <ChevronLeft className="size-4" aria-hidden="true" />
        {prev.label}
      </button>
      <button type="button" className="btn btn-ghost !py-2 text-xs" onClick={() => actions.step(1)}>
        {next.label}
        <ChevronRight className="size-4" aria-hidden="true" />
      </button>
    </div>
  )
}

function useFocusOnOpen() {
  const ref = useRef<HTMLHeadingElement>(null)
  useEffect(() => {
    ref.current?.focus({ preventScroll: true })
  }, [])
  return ref
}

function SidePanel({ id }: { id: Exclude<StopId, 'desk'> }) {
  const wide = useMediaQuery('(min-width: 900px)')
  const reduce = useReducedMotion()
  const p = PANELS[id]
  const heading = useFocusOnOpen()
  const from = reduce ? { opacity: 0 } : wide ? { opacity: 0, x: 48 } : { opacity: 0, y: 60 }
  return (
    <motion.section
      initial={from}
      animate={{ opacity: 1, x: 0, y: 0, transition: { duration: 0.5, delay: reduce ? 0 : 0.25, ease: [0.16, 1, 0.3, 1] } }}
      exit={{ ...from, transition: { duration: 0.2 } }}
      aria-labelledby={`panel-${id}`}
      className="glass fixed z-30 flex flex-col overflow-hidden rounded-3xl max-[899px]:inset-x-2 max-[899px]:bottom-2 max-[899px]:max-h-[60svh] min-[900px]:top-20 min-[900px]:right-5 min-[900px]:bottom-5 min-[900px]:w-[min(31rem,42vw)]"
    >
      <header className="flex items-start gap-3 px-5 pt-5 pb-4 sm:px-6">
        <div className="min-w-0 flex-1">
          <p className="label !text-amber">{p.eyebrow}</p>
          <h2 id={`panel-${id}`} ref={heading} tabIndex={-1} className="mt-1.5 font-display text-2xl font-semibold tracking-tight text-ink outline-none sm:text-[1.7rem]">
            {p.title}
          </h2>
          {p.subtitle && <p className="mt-0.5 text-sm text-muted">{p.subtitle}</p>}
        </div>
        <button type="button" className="icon-btn shrink-0" onClick={actions.unfocus} aria-label="Back to the room">
          <X className="size-4" aria-hidden="true" />
        </button>
      </header>
      <div className="scroll-slim min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 pb-6 sm:px-6">{p.body()}</div>
      <PrevNext id={id} />
    </motion.section>
  )
}

/** The computer's screen grows into a little desktop window with the project browser. */
function ProjectWindow() {
  const reduce = useReducedMotion()
  const selected = useRoom((s) => s.project) || projects[0].slug
  const heading = useFocusOnOpen()
  const scroller = useRef<HTMLDivElement>(null)
  const project = projects.find((p) => p.slug === selected)

  const select = (slug: string) => {
    room.set({ project: slug })
    scroller.current?.scrollTo({ top: 0 })
  }

  return (
    <motion.section
      initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.55, y: 30 }}
      animate={{ opacity: 1, scale: 1, y: 0, transition: { duration: 0.55, delay: reduce ? 0 : 0.35, ease: [0.16, 1, 0.3, 1] } }}
      exit={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.6, y: 30, transition: { duration: 0.22 } }}
      aria-labelledby="panel-desk"
      className="fixed inset-2 z-30 flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#15131a]/95 shadow-[0_40px_120px_-20px_rgb(0_0_0/0.8)] backdrop-blur-xl sm:inset-x-[max(1rem,5vw)] sm:top-[5.25rem] sm:bottom-5 lg:inset-x-[max(1rem,calc((100vw-72rem)/2))]"
    >
      {/* title bar */}
      <div className="flex items-center gap-3 border-b border-white/10 bg-white/[0.03] px-3 py-2.5 sm:px-4">
        <div className="flex gap-1.5" aria-hidden="true">
          <span className="size-3 rounded-full bg-[#ff5f57]" />
          <span className="size-3 rounded-full bg-[#febc2e]" />
          <span className="size-3 rounded-full bg-[#28c840]" />
        </div>
        <h2 id="panel-desk" ref={heading} tabIndex={-1} className="min-w-0 flex-1 truncate text-center font-mono text-xs text-muted outline-none">
          srijit@room: ~/projects
        </h2>
        <button type="button" className="icon-btn !size-8 shrink-0" onClick={actions.unfocus} aria-label="Close the computer and go back to the room">
          <X className="size-4" aria-hidden="true" />
        </button>
      </div>
      <div className="flex min-h-0 flex-1 flex-col md:flex-row">
        <aside className="scroll-slim shrink-0 overflow-x-auto border-b border-white/10 p-2 md:w-60 md:overflow-y-auto md:border-r md:border-b-0 md:p-3">
          <p className="label hidden px-2 pt-1 pb-3 md:block">Projects</p>
          <ProjectList selected={selected} onSelect={select} />
        </aside>
        <div ref={scroller} id="project-detail" role="tabpanel" aria-labelledby={`tab-${selected}`} className="scroll-slim min-h-0 flex-1 overflow-y-auto overscroll-contain p-5 sm:p-8">
          <AnimatePresence mode="wait">
            <motion.div key={selected} initial={reduce ? false : { opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, transition: { duration: 0.1 } }}>
              {selected === TOOLBOX_ID || !project ? <Toolbox /> : <ProjectDetail project={project} />}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
      <PrevNext id="desk" />
    </motion.section>
  )
}
