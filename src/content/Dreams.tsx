import { Bike, Camera, Gamepad2 } from 'lucide-react'
import { site } from '../config/site'

const ICONS = { rides: Bike, games: Gamepad2, photography: Camera } as const

export function DreamsContent() {
  return (
    <div className="space-y-7">
      <ul className="grid gap-3">
        {site.dreams.items.map((d) => {
          const Icon = ICONS[d.id]
          return (
            <li key={d.id} className="flex gap-4 rounded-2xl border border-line bg-bg-2/70 p-4">
              <span className="grid size-10 shrink-0 place-items-center rounded-full bg-amber/15 text-amber" aria-hidden="true">
                <Icon className="size-5" strokeWidth={1.8} />
              </span>
              <div>
                <p className="font-display text-base font-semibold text-ink">{d.title}</p>
                <p className="mt-1 text-sm leading-relaxed text-muted">{d.note}</p>
              </div>
            </li>
          )
        })}
      </ul>
      <div>
        <h3 className="label mb-3">Favourite games</h3>
        <ol className="grid grid-cols-3 gap-3">
          {site.games.map((g) => (
            <li key={g.title}>
              <div
                className="flex aspect-[4/5] flex-col justify-end rounded-lg p-2.5 shadow-[inset_0_6px_0_rgb(0_0_0/0.35)]"
                style={{ background: g.bg, color: g.ink }}
                aria-hidden="true"
              >
                {g.short.filter(Boolean).map((l) => (
                  <span key={l} className="block font-display text-[0.7rem] leading-tight font-bold tracking-wide sm:text-xs">
                    {l}
                  </span>
                ))}
              </div>
              <p className="mt-2 text-xs leading-snug text-ink/85">{g.title}</p>
            </li>
          ))}
        </ol>
      </div>
    </div>
  )
}
