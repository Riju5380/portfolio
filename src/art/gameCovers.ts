// Original, hand-coded cover art for the favourite-games shelf.
// These are mood pieces (landscapes only) — not the official box art, logos or characters,
// which belong to the games' publishers. No three.js here: the simple view uses this too.

export type CoverArt = 'western-red' | 'overgrown-city' | 'western-sepia'

export type GameCover = { title: string; short: readonly string[]; art: CoverArt; ink: string }

const DISPLAY = '"Space Grotesk Variable", "Space Grotesk", system-ui, sans-serif'

/** Tiny seeded random so every cover looks the same on each visit. */
function rand(seed: number) {
  let s = seed
  return () => {
    s = (s * 16807) % 2147483647
    return (s - 1) / 2147483646
  }
}

function sky(ctx: CanvasRenderingContext2D, w: number, h: number, stops: [number, string][]) {
  const g = ctx.createLinearGradient(0, 0, 0, h)
  stops.forEach(([o, c]) => g.addColorStop(o, c))
  ctx.fillStyle = g
  ctx.fillRect(0, 0, w, h)
}

function ridge(ctx: CanvasRenderingContext2D, w: number, h: number, color: string, base: number, points: [number, number][]) {
  ctx.fillStyle = color
  ctx.beginPath()
  ctx.moveTo(0, h)
  ctx.lineTo(0, base * h)
  points.forEach(([x, y]) => ctx.lineTo(x * w, y * h))
  ctx.lineTo(w, h)
  ctx.closePath()
  ctx.fill()
}

/** Flat-topped desert mesas. */
function mesas(ctx: CanvasRenderingContext2D, w: number, h: number, color: string, y: number, seed: number) {
  const r = rand(seed)
  ctx.fillStyle = color
  let x = -20
  while (x < w + 20) {
    const top = y - (20 + r() * 50)
    const width = 60 + r() * 90
    ctx.beginPath()
    ctx.moveTo(x, y)
    ctx.lineTo(x + 14, top)
    ctx.lineTo(x + width - 14, top)
    ctx.lineTo(x + width, y)
    ctx.fill()
    x += width + r() * 60
  }
  ctx.fillRect(0, y, w, h - y)
}

function rider(ctx: CanvasRenderingContext2D, x: number, y: number, s: number, color: string) {
  ctx.fillStyle = color
  ctx.save()
  ctx.translate(x, y)
  ctx.scale(s, s)
  // horse body, neck, head, legs, tail
  ctx.beginPath()
  ctx.ellipse(0, 0, 22, 9, 0, 0, Math.PI * 2)
  ctx.fill()
  ctx.beginPath()
  ctx.moveTo(16, -4)
  ctx.lineTo(28, -20)
  ctx.lineTo(36, -18)
  ctx.lineTo(24, 2)
  ctx.fill()
  ctx.fillRect(-18, 4, 4, 18)
  ctx.fillRect(-9, 5, 4, 17)
  ctx.fillRect(9, 5, 4, 17)
  ctx.fillRect(17, 3, 4, 18)
  ctx.beginPath()
  ctx.moveTo(-21, -3)
  ctx.quadraticCurveTo(-34, 2, -30, 14)
  ctx.lineTo(-26, 12)
  ctx.quadraticCurveTo(-28, 4, -19, 1)
  ctx.fill()
  // rider and wide-brim hat
  ctx.fillRect(-4, -26, 9, 20)
  ctx.beginPath()
  ctx.arc(0.5, -30, 5, 0, Math.PI * 2)
  ctx.fill()
  ctx.fillRect(-9, -35, 19, 3)
  ctx.fillRect(-4, -40, 9, 6)
  ctx.restore()
}

function cactus(ctx: CanvasRenderingContext2D, x: number, y: number, s: number, color: string) {
  ctx.fillStyle = color
  ctx.save()
  ctx.translate(x, y)
  ctx.scale(s, s)
  const arm = (ax: number, ay: number, dir: number) => {
    ctx.beginPath()
    ctx.roundRect(ax, ay, 8 * dir, 8, 4)
    ctx.fill()
    ctx.beginPath()
    ctx.roundRect(ax + 8 * dir - (dir > 0 ? 8 : 0), ay - 22, 8, 30, 4)
    ctx.fill()
  }
  ctx.beginPath()
  ctx.roundRect(-6, -70, 12, 70, 6)
  ctx.fill()
  arm(6, -36, 1)
  arm(-6, -26, -1)
  ctx.restore()
}

function windmill(ctx: CanvasRenderingContext2D, x: number, y: number, color: string) {
  ctx.strokeStyle = color
  ctx.lineWidth = 3
  ctx.beginPath()
  ctx.moveTo(x - 12, y)
  ctx.lineTo(x, y - 90)
  ctx.lineTo(x + 12, y)
  ctx.moveTo(x - 8, y - 30)
  ctx.lineTo(x + 8, y - 30)
  ctx.moveTo(x - 5, y - 60)
  ctx.lineTo(x + 5, y - 60)
  ctx.stroke()
  ctx.lineWidth = 2
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2
    ctx.beginPath()
    ctx.moveTo(x, y - 92)
    ctx.lineTo(x + Math.cos(a) * 22, y - 92 + Math.sin(a) * 22)
    ctx.stroke()
  }
}

function westernRed(ctx: CanvasRenderingContext2D, w: number, h: number) {
  sky(ctx, w, h, [
    [0, '#2a0b10'],
    [0.45, '#9e1f1a'],
    [0.7, '#e2582b'],
    [1, '#f4a347'],
  ])
  ctx.fillStyle = 'rgba(255,214,150,0.9)'
  ctx.beginPath()
  ctx.arc(w * 0.62, h * 0.6, w * 0.17, 0, Math.PI * 2)
  ctx.fill()
  mesas(ctx, w, h, '#6e1a17', h * 0.68, 3)
  ridge(ctx, w, h, '#3d0d0d', 0.82, [
    [0.2, 0.8],
    [0.45, 0.76],
    [0.7, 0.79],
    [1, 0.75],
  ])
  ridge(ctx, w, h, '#1c0607', 0.9, [
    [0.3, 0.86],
    [0.55, 0.84],
    [0.8, 0.88],
    [1, 0.86],
  ])
  rider(ctx, w * 0.42, h * 0.795, w / 300, '#1c0607')
}

function overgrownCity(ctx: CanvasRenderingContext2D, w: number, h: number) {
  sky(ctx, w, h, [
    [0, '#0c1c1c'],
    [0.55, '#2e5650'],
    [1, '#a9c3a0'],
  ])
  const r = rand(9)
  // distant ruined towers with broken tops
  for (let i = 0; i < 7; i++) {
    const bw = w * (0.1 + r() * 0.1)
    const bx = (i / 7) * w + r() * 10 - 10
    const top = h * (0.3 + r() * 0.25)
    ctx.fillStyle = i % 2 ? '#1f3a37' : '#25443f'
    ctx.beginPath()
    ctx.moveTo(bx, h)
    ctx.lineTo(bx, top + 10)
    ctx.lineTo(bx + bw * 0.3, top)
    ctx.lineTo(bx + bw * 0.55, top + 18)
    ctx.lineTo(bx + bw, top + 6)
    ctx.lineTo(bx + bw, h)
    ctx.fill()
    ctx.fillStyle = 'rgba(10,20,20,0.55)'
    for (let y = top + 26; y < h * 0.85; y += 16) for (let x = bx + 5; x < bx + bw - 6; x += 11) if (r() > 0.25) ctx.fillRect(x, y, 5, 8)
  }
  // hanging vines
  ctx.strokeStyle = '#4f7a3a'
  ctx.lineWidth = 3
  for (let i = 0; i < 9; i++) {
    const x = r() * w
    ctx.beginPath()
    ctx.moveTo(x, h * 0.3 + r() * 40)
    ctx.quadraticCurveTo(x + 8, h * 0.5, x - 4, h * (0.55 + r() * 0.2))
    ctx.stroke()
  }
  // foreground leaves
  ctx.fillStyle = '#16301f'
  for (let i = 0; i < 26; i++) {
    const x = r() * w
    const y = h * (0.78 + r() * 0.22)
    ctx.beginPath()
    ctx.ellipse(x, y, 14 + r() * 16, 6 + r() * 6, r() * Math.PI, 0, Math.PI * 2)
    ctx.fill()
  }
  ctx.fillStyle = 'rgba(233,247,215,0.8)'
  for (let i = 0; i < 14; i++) {
    ctx.beginPath()
    ctx.arc(r() * w, h * (0.35 + r() * 0.4), 1.6, 0, Math.PI * 2)
    ctx.fill()
  }
}

function westernSepia(ctx: CanvasRenderingContext2D, w: number, h: number) {
  sky(ctx, w, h, [
    [0, '#6b4a22'],
    [0.5, '#c8923f'],
    [1, '#f1d39a'],
  ])
  ctx.fillStyle = 'rgba(255,240,205,0.85)'
  ctx.beginPath()
  ctx.arc(w * 0.3, h * 0.42, w * 0.13, 0, Math.PI * 2)
  ctx.fill()
  mesas(ctx, w, h, '#8a5e2c', h * 0.72, 21)
  ridge(ctx, w, h, '#4a2f14', 0.86, [
    [0.4, 0.84],
    [0.75, 0.87],
    [1, 0.85],
  ])
  windmill(ctx, w * 0.78, h * 0.86, '#2e1c0b')
  cactus(ctx, w * 0.18, h * 0.9, w / 300, '#2e1c0b')
  cactus(ctx, w * 0.55, h * 0.93, (w / 300) * 0.7, '#2e1c0b')
}

const ART: Record<CoverArt, (ctx: CanvasRenderingContext2D, w: number, h: number) => void> = {
  'western-red': westernRed,
  'overgrown-city': overgrownCity,
  'western-sepia': westernSepia,
}

/** Draws a full cover (art + title) into a canvas of any size with a 3:4 ratio. */
export function drawGameCover(ctx: CanvasRenderingContext2D, w: number, h: number, game: GameCover) {
  ART[game.art](ctx, w, h)
  // title plate at the top
  const shade = ctx.createLinearGradient(0, 0, 0, h * 0.42)
  shade.addColorStop(0, 'rgba(0,0,0,0.6)')
  shade.addColorStop(1, 'rgba(0,0,0,0)')
  ctx.fillStyle = shade
  ctx.fillRect(0, 0, w, h * 0.42)
  ctx.fillStyle = game.ink
  ctx.textAlign = 'center'
  ctx.textBaseline = 'alphabetic'
  ctx.shadowColor = 'rgba(0,0,0,0.5)'
  ctx.shadowBlur = w * 0.02
  const lines = game.short.filter(Boolean)
  const u = w / 300
  let y = 54 * u
  for (const l of lines) {
    const big = l.length <= 3 || l.startsWith('PART')
    ctx.font = `700 ${(big ? 44 : 36) * u}px ${DISPLAY}`
    ctx.fillText(l, w / 2, y)
    y += (big ? 50 : 42) * u
  }
  ctx.shadowBlur = 0
}
