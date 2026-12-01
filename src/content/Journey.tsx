import { Briefcase, GraduationCap } from 'lucide-react'
import { site } from '../config/site'

/** School → university → internship → current job, newest at the bottom like the wall. */
export function JourneyContent() {
  return (
    <ol className="relative space-y-4 before:absolute before:top-3 before:bottom-3 before:left-[1.05rem] before:w-px before:bg-line-strong">
      {site.journey.map((j) => {
        const edu = j.kind === 'education'
        const Icon = edu ? GraduationCap : Briefcase
        return (
          <li key={j.place} className="relative flex gap-4">
            <span
              className={`relative z-10 mt-1 grid size-[2.1rem] shrink-0 place-items-center rounded-full border ${edu ? 'border-teal/40 bg-[#17302d] text-teal' : 'border-amber/40 bg-[#3a2716] text-amber'}`}
              aria-hidden="true"
            >
              <Icon className="size-4" strokeWidth={1.8} />
            </span>
            <div className="min-w-0 flex-1 rounded-2xl border border-line bg-bg-2/70 p-4">
              <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
                <span className={`label ${edu ? '!text-teal' : '!text-amber'}`}>{edu ? 'Education' : 'Career'}</span>
                <span className="font-mono text-xs text-muted">{j.when}</span>
              </div>
              <p className="mt-2 font-display text-lg font-semibold leading-snug text-ink">{j.place}</p>
              <p className="text-sm text-ink/85">{j.title}</p>
              <p className="mt-2 text-sm leading-relaxed text-muted">{j.detail}</p>
            </div>
          </li>
        )
      })}
    </ol>
  )
}
