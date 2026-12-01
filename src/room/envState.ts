import { Color } from 'three'
import { room } from './store'
import { PHASE_PREVIEW_HOURS, localHour } from './timeOfDay'

// Lighting keyframes over 24 hours, blended every frame.

type Key = {
  h: number
  skyTop: string
  skyBottom: string
  sun: string
  sunI: number
  amb: string
  ambI: number
  night: number
}

const NIGHT: Omit<Key, 'h'> = { skyTop: '#060a1f', skyBottom: '#1d2a5c', sun: '#7d95ff', sunI: 0.5, amb: '#7088e6', ambI: 1.3, night: 1 }
const DAY: Omit<Key, 'h'> = { skyTop: '#3f95f2', skyBottom: '#cfe9ff', sun: '#fff1d6', sunI: 3.2, amb: '#fff8ef', ambI: 2.1, night: 0 }

const KEYS: Key[] = [
  { h: 0, ...NIGHT },
  { h: 4.6, ...NIGHT },
  { h: 6.1, skyTop: '#4a5b9c', skyBottom: '#ffb38a', sun: '#ffb27a', sunI: 1.9, amb: '#ffc8a6', ambI: 1.35, night: 0.2 },
  { h: 8, ...DAY },
  { h: 16.2, ...DAY },
  { h: 18.1, skyTop: '#5a4a8c', skyBottom: '#ff8648', sun: '#ff9a55', sunI: 2.1, amb: '#ffbf96', ambI: 1.35, night: 0.25 },
  { h: 19.4, skyTop: '#1a2050', skyBottom: '#86598c', sun: '#a3a8ff', sunI: 0.7, amb: '#8a86d0', ambI: 1.3, night: 0.75 },
  { h: 20.6, ...NIGHT },
  { h: 24, ...NIGHT },
]

const parsed = KEYS.map((k) => ({
  ...k,
  skyTopC: new Color(k.skyTop),
  skyBottomC: new Color(k.skyBottom),
  sunC: new Color(k.sun),
  ambC: new Color(k.amb),
}))

/** Mutable environment state, updated every frame and read by lights and materials. */
export type Env = {
  hour: number
  skyTop: Color
  skyBottom: Color
  sun: Color
  sunI: number
  amb: Color
  ambI: number
  /** 0 = full day, 1 = full night */
  night: number
  /** 0..1, how high the sun is (0 below horizon) */
  sunHeight: number
  /** -1..1, sun position left → right across the window */
  sunX: number
}

export function createEnv(hour: number): Env {
  const env: Env = {
    hour,
    skyTop: new Color(),
    skyBottom: new Color(),
    sun: new Color(),
    sunI: 0,
    amb: new Color(),
    ambI: 0,
    night: 0,
    sunHeight: 0,
    sunX: 0,
  }
  sampleEnv(env, hour)
  return env
}

export function sampleEnv(env: Env, hour: number) {
  const h = ((hour % 24) + 24) % 24
  let i = 0
  while (i < parsed.length - 2 && parsed[i + 1].h <= h) i++
  const a = parsed[i]
  const b = parsed[i + 1]
  const t = b.h === a.h ? 0 : (h - a.h) / (b.h - a.h)
  env.hour = h
  env.skyTop.copy(a.skyTopC).lerp(b.skyTopC, t)
  env.skyBottom.copy(a.skyBottomC).lerp(b.skyBottomC, t)
  env.sun.copy(a.sunC).lerp(b.sunC, t)
  env.amb.copy(a.ambC).lerp(b.ambC, t)
  env.sunI = a.sunI + (b.sunI - a.sunI) * t
  env.ambI = a.ambI + (b.ambI - a.ambI) * t
  env.night = a.night + (b.night - a.night) * t
  // Sun travels across the window from 6:00 to 18:30
  const s = (h - 6) / 12.5
  env.sunHeight = s > 0 && s < 1 ? Math.sin(s * Math.PI) : 0
  env.sunX = Math.max(-1.2, Math.min(1.2, s * 2 - 1))
}


/** The room's live lighting state. Updated every frame by <EnvDriver/>, read by lights and materials. */
const preview = room.get().phaseOverride
export const env = createEnv(preview ? PHASE_PREVIEW_HOURS[preview] : localHour())
