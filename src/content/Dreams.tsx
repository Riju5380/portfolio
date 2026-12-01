import { Bike, Camera, Gamepad2 } from 'lucide-react'
import { site } from '../config/site'
import { GameCoverArt } from './GameCoverArt'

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
              <GameCoverArt game={g} />
              <p className="mt-2 text-xs leading-snug text-ink/85">{g.title}</p>
            </li>
          ))}
        </ol>
      </div>
    </div>
  )
}
