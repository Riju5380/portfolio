// The room's light follows the visitor's local clock. A handful of keyframes over
// 24 hours are blended so the change is smooth (and a "time-lapse" plays when the
// visitor previews another time of day).

export type Phase = 'night' | 'dawn' | 'day' | 'sunset'

export const PHASE_PREVIEW_HOURS: Record<Phase, number> = {
  dawn: 6.3,
  day: 12.5,
  sunset: 18.1,
  night: 22.5,
}

export function phaseForHour(h: number): Phase {
  const x = ((h % 24) + 24) % 24
  if (x >= 5 && x < 7.25) return 'dawn'
  if (x >= 7.25 && x < 17) return 'day'
  if (x >= 17 && x < 19.75) return 'sunset'
  return 'night'
}

export const PHASE_COPY: Record<Phase, { label: string; line: string }> = {
  dawn: { label: 'Dawn', line: 'dawn: the room is soft and warm.' },
  day: { label: 'Day', line: 'daytime: the room is bright and sunny.' },
  sunset: { label: 'Sunset', line: 'sunset: the room glows orange.' },
  night: { label: 'Night', line: 'night: the room turns blue and the lamps come on.' },
}

/** Shortest signed distance from a to b on a 24h clock. */
export function hourDelta(a: number, b: number) {
  let d = (b - a) % 24
  if (d > 12) d -= 24
  if (d < -12) d += 24
  return d
}

export function localHour(date = new Date()) {
  return date.getHours() + date.getMinutes() / 60
}

export function formatClock(date = new Date()) {
  return date.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })
}
