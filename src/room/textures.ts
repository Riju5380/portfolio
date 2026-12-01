import { CanvasTexture, RepeatWrapping, SRGBColorSpace } from 'three'
import { projects } from '../config/projects'
import { site, type JourneyItem } from '../config/site'
import { seeded } from './util'

// Everything readable inside the room (cards, sticky notes, posters, the monitor)
// is drawn on a <canvas> at runtime: no image downloads, crisp text, easy to edit
// through the config files.

export const FONT = {
  display: '"Space Grotesk Variable", "Space Grotesk", system-ui, sans-serif',
  sans: '"Inter Variable", Inter, system-ui, sans-serif',
  mono: '"JetBrains Mono Variable", "JetBrains Mono", ui-monospace, monospace',
}

type Draw = (ctx: CanvasRenderingContext2D, w: number, h: number) => void

export function canvasTexture(w: number, h: number, draw: Draw, repeat?: [number, number]) {
  const c = document.createElement('canvas')
  c.width = w
  c.height = h
  const ctx = c.getContext('2d')!
  draw(ctx, w, h)
  const t = new CanvasTexture(c)
  t.colorSpace = SRGBColorSpace
  t.anisotropy = 8
  if (repeat) {
    t.wrapS = t.wrapT = RepeatWrapping
    t.repeat.set(repeat[0], repeat[1])
  }
  return t
}

function rr(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  ctx.beginPath()
  ctx.roundRect(x, y, w, h, r)
}

/** Draws wrapped text, returns the y after the last line. */
function wrap(ctx: CanvasRenderingContext2D, text: string, x: number, y: number, maxW: number, lh: number, maxLines = 99) {
  const words = text.split(' ')
  let line = ''
  let lines = 0
  for (let i = 0; i < words.length; i++) {
    const test = line ? `${line} ${words[i]}` : words[i]
    if (ctx.measureText(test).width > maxW && line) {
      lines++
      if (lines === maxLines) {
        ctx.fillText(`${line}…`, x, y)
        return y + lh
      }
      ctx.fillText(line, x, y)
      line = words[i]
      y += lh
    } else line = test
  }
  ctx.fillText(line, x, y)
  return y + lh
}

export function woodFloor() {
  return canvasTexture(
    512,
    512,
    (ctx, w, h) => {
      const rnd = seeded(7)
      const rows = 8
      const rh = h / rows
      for (let r = 0; r < rows; r++) {
        let x = -rnd() * 200
        while (x < w) {
          const len = 140 + rnd() * 160
          const l = 52 + rnd() * 10
          ctx.fillStyle = `hsl(${26 + rnd() * 6} 42% ${l}%)`
          ctx.fillRect(x, r * rh, len, rh)
          // grain
          ctx.strokeStyle = 'rgba(80,45,20,0.12)'
          ctx.lineWidth = 1
          for (let g = 0; g < 5; g++) {
            const gy = r * rh + 6 + rnd() * (rh - 12)
            ctx.beginPath()
            ctx.moveTo(x + 4, gy)
            ctx.bezierCurveTo(x + len * 0.3, gy + 3, x + len * 0.6, gy - 3, x + len - 4, gy)
            ctx.stroke()
          }
          ctx.fillStyle = 'rgba(60,32,12,0.55)'
          ctx.fillRect(x, r * rh, 2, rh)
          x += len
        }
        ctx.fillStyle = 'rgba(60,32,12,0.5)'
        ctx.fillRect(0, r * rh, w, 2)
      }
    },
    [3, 3],
  )
}

export function rug() {
  return canvasTexture(512, 384, (ctx, w, h) => {
    ctx.fillStyle = '#3d5a80'
    rr(ctx, 0, 0, w, h, 60)
    ctx.fill()
    ctx.strokeStyle = '#f2e9dc'
    ctx.lineWidth = 10
    rr(ctx, 26, 26, w - 52, h - 52, 44)
    ctx.stroke()
    ctx.strokeStyle = '#ee6c4d'
    ctx.lineWidth = 8
    rr(ctx, 50, 50, w - 100, h - 100, 30)
    ctx.stroke()
    ctx.fillStyle = 'rgba(242,233,220,0.85)'
    for (let i = 0; i < 9; i++) {
      ctx.beginPath()
      ctx.arc(90 + i * 41.5, h / 2, 7, 0, Math.PI * 2)
      ctx.fill()
    }
  })
}

export function journeyCard(item: JourneyItem) {
  return canvasTexture(640, 460, (ctx, w, h) => {
    ctx.fillStyle = '#fbf6ec'
    ctx.fillRect(0, 0, w, h)
    const edu = item.kind === 'education'
    ctx.fillStyle = edu ? '#2d6a8a' : '#d9822b'
    rr(ctx, 36, 34, edu ? 190 : 140, 40, 20)
    ctx.fill()
    ctx.fillStyle = '#fff'
    ctx.font = `700 22px ${FONT.mono}`
    ctx.textBaseline = 'middle'
    ctx.fillText(edu ? 'EDUCATION' : 'CAREER', 54, 55)
    ctx.textBaseline = 'alphabetic'
    ctx.fillStyle = '#7a6f62'
    ctx.font = `600 30px ${FONT.mono}`
    ctx.textAlign = 'right'
    ctx.fillText(item.when, w - 36, 64)
    ctx.textAlign = 'left'
    ctx.fillStyle = '#1f1b16'
    ctx.font = `700 50px ${FONT.display}`
    let y = wrap(ctx, item.place, 36, 160, w - 72, 56, 2)
    ctx.fillStyle = '#4a433b'
    ctx.font = `500 32px ${FONT.sans}`
    y = wrap(ctx, item.title, 36, y + 14, w - 72, 40, 2)
    if (edu) {
      ctx.fillStyle = '#2d6a8a'
      ctx.font = `700 34px ${FONT.display}`
      ctx.fillText(item.detail, 36, Math.min(y + 24, h - 40))
    }
  })
}

export function journeyTitle() {
  return canvasTexture(1024, 200, (ctx, w, h) => {
    ctx.fillStyle = '#7a4e2d'
    rr(ctx, 0, 0, w, h, 30)
    ctx.fill()
    ctx.fillStyle = '#8d5c37'
    rr(ctx, 12, 12, w - 24, h - 24, 22)
    ctx.fill()
    ctx.fillStyle = '#fbf1de'
    ctx.font = `700 92px ${FONT.display}`
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.fillText('THE JOURNEY  →', w / 2, h / 2 + 4)
  })
}

const STICKY = ['#ffe57a', '#ff9ebb', '#9eebc8', '#9cc8ff']

export function stickyNote(text: string, i: number) {
  return canvasTexture(256, 256, (ctx, w, h) => {
    ctx.fillStyle = STICKY[i % STICKY.length]
    ctx.fillRect(0, 0, w, h)
    ctx.fillStyle = 'rgba(0,0,0,0.06)'
    ctx.fillRect(0, 0, w, 34)
    ctx.fillStyle = '#2b2620'
    ctx.font = `700 ${text.length > 8 ? 40 : 50}px ${FONT.display}`
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.fillText(text, w / 2, h / 2 + 12)
  })
}

export function deskPoster() {
  return canvasTexture(1024, 400, (ctx, w, h) => {
    ctx.fillStyle = '#f3e9d8'
    ctx.fillRect(0, 0, w, h)
    ctx.fillStyle = '#ee6c4d'
    ctx.fillRect(0, h - 26, w, 26)
    ctx.fillStyle = '#1f2a36'
    ctx.font = `700 112px ${FONT.display}`
    ctx.textBaseline = 'middle'
    ctx.textAlign = 'center'
    ctx.fillText('build · ship · repeat', w / 2, h / 2 - 20)
    ctx.font = `500 34px ${FONT.mono}`
    ctx.fillStyle = '#5b6b7a'
    ctx.fillText('// pixel perfect, or it isn’t done', w / 2, h / 2 + 76)
  })
}

export function ridePoster() {
  return canvasTexture(720, 500, (ctx, w, h) => {
    const g = ctx.createLinearGradient(0, 0, 0, h)
    g.addColorStop(0, '#2b2d5c')
    g.addColorStop(0.55, '#ee6c4d')
    g.addColorStop(1, '#f7b267')
    ctx.fillStyle = g
    ctx.fillRect(0, 0, w, h)
    ctx.fillStyle = '#ffe3a3'
    ctx.beginPath()
    ctx.arc(w * 0.68, h * 0.5, 70, 0, Math.PI * 2)
    ctx.fill()
    ctx.fillStyle = '#3a2747'
    ctx.beginPath()
    ctx.moveTo(0, h * 0.62)
    ctx.lineTo(w * 0.22, h * 0.42)
    ctx.lineTo(w * 0.42, h * 0.6)
    ctx.lineTo(w * 0.62, h * 0.38)
    ctx.lineTo(w, h * 0.64)
    ctx.lineTo(w, h)
    ctx.lineTo(0, h)
    ctx.fill()
    ctx.fillStyle = '#231a2e'
    ctx.beginPath()
    ctx.moveTo(w * 0.47, h * 0.66)
    ctx.lineTo(w * 0.53, h * 0.66)
    ctx.lineTo(w * 0.8, h)
    ctx.lineTo(w * 0.2, h)
    ctx.fill()
    // bike
    ctx.strokeStyle = '#fbf1de'
    ctx.lineWidth = 7
    ctx.lineCap = 'round'
    ctx.lineJoin = 'round'
    const bx = w * 0.3
    const by = h * 0.82
    ctx.beginPath()
    ctx.arc(bx, by, 34, 0, Math.PI * 2)
    ctx.arc(bx + 130, by, 34, 0, Math.PI * 2)
    ctx.stroke()
    ctx.beginPath()
    ctx.moveTo(bx, by)
    ctx.lineTo(bx + 45, by - 48)
    ctx.lineTo(bx + 100, by - 48)
    ctx.lineTo(bx + 130, by)
    ctx.moveTo(bx + 45, by - 48)
    ctx.lineTo(bx + 70, by)
    ctx.lineTo(bx + 100, by - 48)
    ctx.moveTo(bx + 100, by - 48)
    ctx.lineTo(bx + 92, by - 72)
    ctx.lineTo(bx + 112, by - 74)
    ctx.stroke()
    ctx.fillStyle = '#fbf1de'
    ctx.font = `700 64px ${FONT.display}`
    ctx.fillText('WEEKEND', 34, 86)
    ctx.fillText('RIDES', 34, 150)
  })
}

export function doorHanger() {
  return canvasTexture(300, 520, (ctx, w, h) => {
    ctx.fillStyle = '#fbf1de'
    rr(ctx, 0, 0, w, h, 40)
    ctx.fill()
    ctx.globalCompositeOperation = 'destination-out'
    ctx.beginPath()
    ctx.arc(w / 2, 78, 46, 0, Math.PI * 2)
    ctx.fill()
    ctx.globalCompositeOperation = 'source-over'
    ctx.fillStyle = '#ee6c4d'
    ctx.fillRect(0, 150, w, 10)
    ctx.fillStyle = '#1f2a36'
    ctx.textAlign = 'center'
    ctx.font = `700 64px ${FONT.display}`
    ctx.fillText('THANK', w / 2, 240)
    ctx.fillText('YOU', w / 2, 306)
    ctx.font = `600 32px ${FONT.sans}`
    ctx.fillStyle = '#5b6b7a'
    ctx.fillText('for visiting', w / 2, 362)
    ctx.fillStyle = '#ee6c4d'
    ctx.font = `700 60px ${FONT.display}`
    ctx.fillText('♥', w / 2, 450)
  })
}

export function welcomeMat() {
  return canvasTexture(512, 320, (ctx, w, h) => {
    ctx.fillStyle = '#a8743f'
    rr(ctx, 0, 0, w, h, 26)
    ctx.fill()
    ctx.strokeStyle = '#6e4622'
    ctx.lineWidth = 10
    rr(ctx, 22, 22, w - 44, h - 44, 16)
    ctx.stroke()
    ctx.fillStyle = '#5a3818'
    ctx.font = `700 110px ${FONT.display}`
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.fillText('HELLO', w / 2, h / 2 + 6)
  })
}

export function clockFace() {
  return canvasTexture(256, 256, (ctx, w) => {
    const c = w / 2
    ctx.fillStyle = '#fbf6ec'
    ctx.beginPath()
    ctx.arc(c, c, c, 0, Math.PI * 2)
    ctx.fill()
    ctx.fillStyle = '#1f2a36'
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2
      const big = i % 3 === 0
      ctx.save()
      ctx.translate(c + Math.sin(a) * (c - 22), c - Math.cos(a) * (c - 22))
      ctx.rotate(a)
      ctx.fillRect(-(big ? 4 : 2), -(big ? 14 : 8), big ? 8 : 4, big ? 28 : 16)
      ctx.restore()
    }
  })
}

/** The monitor shows a little desktop with an icon per project. */
export function monitorScreen() {
  return canvasTexture(1024, 580, (ctx, w, h) => {
    const g = ctx.createLinearGradient(0, 0, w, h)
    g.addColorStop(0, '#1b2140')
    g.addColorStop(1, '#3a2346')
    ctx.fillStyle = g
    ctx.fillRect(0, 0, w, h)
    // menu bar
    ctx.fillStyle = 'rgba(255,255,255,0.08)'
    ctx.fillRect(0, 0, w, 40)
    ctx.fillStyle = '#e8e6f0'
    ctx.font = `600 22px ${FONT.mono}`
    ctx.textBaseline = 'middle'
    ctx.fillText('srijit@room:~/projects', 20, 21)
    ctx.textAlign = 'right'
    ctx.fillText('● ● ●', w - 20, 21)
    ctx.textAlign = 'center'
    // icons
    const cols = 3
    const iw = 120
    const gapX = 120
    const startX = (w - (cols * iw + (cols - 1) * gapX)) / 2
    projects.slice(0, 6).forEach((p, i) => {
      const x = startX + (i % cols) * (iw + gapX)
      const y = 86 + Math.floor(i / cols) * 196
      ctx.fillStyle = p.icon.bg
      rr(ctx, x, y, iw, iw, 28)
      ctx.fill()
      ctx.fillStyle = '#fff'
      ctx.font = `700 64px ${FONT.display}`
      ctx.fillText(p.icon.glyph, x + iw / 2, y + iw / 2 + 4)
      ctx.fillStyle = '#e8e6f0'
      ctx.font = `600 22px ${FONT.sans}`
      ctx.fillText(p.title.length > 16 ? `${p.title.slice(0, 15)}…` : p.title, x + iw / 2, y + iw + 26)
    })
    ctx.fillStyle = 'rgba(255,255,255,0.75)'
    ctx.font = `500 22px ${FONT.mono}`
    ctx.fillText('> click to open my projects_', w / 2, h - 30)
  })
}

export function keyboardKeys() {
  return canvasTexture(512, 160, (ctx, w, h) => {
    ctx.fillStyle = '#23262d'
    ctx.fillRect(0, 0, w, h)
    ctx.fillStyle = '#3a3f49'
    for (let r = 0; r < 4; r++) for (let c = 0; c < 14; c++) ctx.fillRect(10 + c * 35.5, 10 + r * 36, 30, 30)
    ctx.fillStyle = '#4b5260'
    ctx.fillRect(130, 10 + 3 * 36, 240, 30)
  })
}

/** Simple line icons for the dream cloud. */
export function dreamIcon(kind: 'camera' | 'bike' | 'gamepad') {
  return canvasTexture(256, 256, (ctx, w, h) => {
    ctx.clearRect(0, 0, w, h)
    ctx.fillStyle = '#ffffff'
    ctx.beginPath()
    ctx.arc(w / 2, h / 2, 120, 0, Math.PI * 2)
    ctx.fill()
    ctx.strokeStyle = kind === 'camera' ? '#2d6a8a' : kind === 'bike' ? '#ee6c4d' : '#5b8e7d'
    ctx.fillStyle = ctx.strokeStyle
    ctx.lineWidth = 12
    ctx.lineCap = 'round'
    ctx.lineJoin = 'round'
    if (kind === 'camera') {
      rr(ctx, 50, 86, 156, 106, 18)
      ctx.stroke()
      ctx.beginPath()
      ctx.arc(128, 139, 32, 0, Math.PI * 2)
      ctx.stroke()
      ctx.fillRect(98, 66, 50, 18)
    } else if (kind === 'bike') {
      ctx.beginPath()
      ctx.arc(76, 156, 32, 0, Math.PI * 2)
      ctx.moveTo(212, 156)
      ctx.arc(180, 156, 32, 0, Math.PI * 2)
      ctx.stroke()
      ctx.beginPath()
      ctx.moveTo(76, 156)
      ctx.lineTo(108, 110)
      ctx.lineTo(160, 110)
      ctx.lineTo(180, 156)
      ctx.moveTo(108, 110)
      ctx.lineTo(128, 156)
      ctx.lineTo(160, 110)
      ctx.lineTo(152, 84)
      ctx.lineTo(172, 82)
      ctx.stroke()
    } else {
      // gamepad
      ctx.beginPath()
      ctx.moveTo(78, 92)
      ctx.lineTo(178, 92)
      ctx.bezierCurveTo(214, 92, 226, 150, 218, 176)
      ctx.bezierCurveTo(210, 200, 186, 196, 172, 172)
      ctx.lineTo(84, 172)
      ctx.bezierCurveTo(70, 196, 46, 200, 38, 176)
      ctx.bezierCurveTo(30, 150, 42, 92, 78, 92)
      ctx.closePath()
      ctx.stroke()
      ctx.beginPath()
      ctx.moveTo(84, 116)
      ctx.lineTo(84, 148)
      ctx.moveTo(68, 132)
      ctx.lineTo(100, 132)
      ctx.stroke()
      ctx.beginPath()
      ctx.arc(166, 122, 8, 0, Math.PI * 2)
      ctx.arc(186, 142, 8, 0, Math.PI * 2)
      ctx.fill()
    }
  })
}

/** Game case cover: title type only (no logos or box art). */
export function gameCover(g: { short: readonly string[]; bg: string; ink: string }) {
  return canvasTexture(300, 400, (ctx, w, h) => {
    ctx.fillStyle = g.bg
    ctx.fillRect(0, 0, w, h)
    const grad = ctx.createLinearGradient(0, 0, 0, h)
    grad.addColorStop(0, 'rgba(0,0,0,0)')
    grad.addColorStop(1, 'rgba(0,0,0,0.45)')
    ctx.fillStyle = grad
    ctx.fillRect(0, 0, w, h)
    ctx.fillStyle = 'rgba(0,0,0,0.55)'
    ctx.fillRect(0, 0, w, 34)
    ctx.fillStyle = g.ink
    ctx.textAlign = 'center'
    const lines = g.short.filter(Boolean)
    lines.forEach((l, i) => {
      const big = l.length <= 3 || l.startsWith('PART')
      ctx.font = `700 ${big ? 70 : 50}px ${FONT.display}`
      ctx.fillText(l, w / 2, h - 36 - (lines.length - 1 - i) * 62)
    })
  })
}

export function zzz() {
  return canvasTexture(128, 128, (ctx, w, h) => {
    ctx.clearRect(0, 0, w, h)
    ctx.fillStyle = '#ffffff'
    ctx.font = `700 96px ${FONT.display}`
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.fillText('z', w / 2, h / 2)
  })
}

/** Lit-window pattern for the city outside (used as an emissive map). */
export function cityWindows(seed: number) {
  const draw: Draw = (ctx, w, h) => {
    const rnd = seeded(seed)
    ctx.fillStyle = '#000'
    ctx.fillRect(0, 0, w, h)
    for (let y = 10; y < h - 10; y += 18) {
      for (let x = 10; x < w - 10; x += 20) {
        if (rnd() > 0.55) {
          ctx.fillStyle = rnd() > 0.3 ? '#ffd58a' : '#bfe0ff'
          ctx.fillRect(x, y, 10, 10)
        }
      }
    }
  }
  return canvasTexture(128, 256, draw, [2, 5])
}

export function softGlow(color = '#ffffff') {
  return canvasTexture(128, 128, (ctx, w, h) => {
    const g = ctx.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2)
    g.addColorStop(0, color)
    g.addColorStop(0.35, `${color}66`)
    g.addColorStop(1, `${color}00`)
    ctx.fillStyle = g
    ctx.fillRect(0, 0, w, h)
  })
}

export const skillNotes = () => site.skills.map((s, i) => stickyNote(s, i))
