import { Bike, Camera, Sparkles } from 'lucide-react'
import { site } from '../config/site'

const HOBBY_ICONS = { photography: Camera, rides: Bike } as const

export function DreamsContent() {
  return (
    <div className="space-y-7">
      <ol className="space-y-3">
        {site.dreams.items.map((d, i) => (
          <li key={d.title} className="flex gap-4 rounded-2xl border border-line bg-bg-2/70 p-4">
            <span className="mt-0.5 grid size-8 shrink-0 place-items-center rounded-full bg-sky/15 text-sky" aria-hidden="true">
              {i === 0 ? <Sparkles className="size-4" /> : <span className="font-mono text-xs">0{i + 1}</span>}
            </span>
            <div>
              <p className="font-display text-base font-semibold text-ink">{d.title}</p>
              <p className="mt-1 text-sm leading-relaxed text-muted">{d.note}</p>
            </div>
          </li>
        ))}
      </ol>
      <div>
        <h3 className="label mb-3">When I’m not coding</h3>
        <ul className="grid gap-3 sm:grid-cols-2">
          {site.hobbies.map((h) => {
            const Icon = HOBBY_ICONS[h.id]
            return (
              <li key={h.id} className="rounded-2xl border border-line bg-bg-2/70 p-4">
                <Icon className="size-5 text-amber" aria-hidden="true" strokeWidth={1.8} />
                <p className="mt-3 font-display font-semibold text-ink">{h.title}</p>
                <p className="mt-1 text-sm text-muted">{h.note}</p>
              </li>
            )
          })}
        </ul>
      </div>
    </div>
  )
}
