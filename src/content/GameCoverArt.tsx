import { useEffect, useRef } from 'react'
import { drawGameCover, type GameCover } from '../art/gameCovers'

/** Renders the original cover art into a <canvas> (same drawing as the 3D shelf). */
export function GameCoverArt({ game }: { game: GameCover }) {
  const ref = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    let alive = true
    document.fonts.ready.then(() => {
      const c = ref.current
      if (!alive || !c) return
      const ctx = c.getContext('2d')
      if (ctx) drawGameCover(ctx, c.width, c.height, game)
    })
    return () => {
      alive = false
    }
  }, [game])
  return <canvas ref={ref} width={300} height={400} className="block h-auto w-full rounded-lg shadow-lg" aria-hidden="true" />
}
