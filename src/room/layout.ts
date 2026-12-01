// Room geometry shared by the scene, the camera and the HUD.
// Room is 8 × 8 m, 3.2 m tall: x ∈ [-4, 4], z ∈ [-4, 4], floor at y = 0.
// The visitor stands near the middle and turns to the right through the stops:
// window (front wall) → bed (right) → journey wall (right) → desk (back) → door (left).

export type Vec3 = [number, number, number]
export type StopId = 'window' | 'bed' | 'wall' | 'desk' | 'door'

export const ROOM = { halfW: 4, halfD: 4, h: 3.2 }
export const EYE: Vec3 = [0, 1.5, 0.4]
/** Where the visitor starts: just inside the door, looking into the room */
export const ENTRY: Vec3 = [-3.1, 1.55, 0.6]

export type Stop = {
  id: StopId
  index: number
  label: string
  /** Short caption shown when facing the stop */
  caption: string
  /** Point looked at when facing the stop from the middle of the room */
  target: Vec3
  /** Camera pose when the visitor walks up to the object */
  focusPos: Vec3
  focusLook: Vec3
  /** Floating marker above the object */
  marker: Vec3
}

const raw: Omit<Stop, 'index'>[] = [
  {
    id: 'window',
    label: 'Window',
    caption: 'About me, and the sky outside follows your clock',
    target: [0.2, 1.72, -4],
    focusPos: [0.2, 1.62, -1.75],
    focusLook: [0.2, 1.7, -4],
    marker: [0.2, 2.72, -3.8],
  },
  {
    id: 'bed',
    label: 'Bed',
    caption: 'Bike rides, games and photography',
    target: [2.9, 1.35, -1.8],
    focusPos: [0.1, 1.72, 0.5],
    focusLook: [2.8, 1.55, -2.3],
    marker: [2.85, 2.95, -1.8],
  },
  {
    id: 'wall',
    label: 'Journey',
    caption: 'From school to where I work now',
    target: [4, 1.72, 1.3],
    focusPos: [-0.75, 1.8, 1.45],
    focusLook: [4, 1.8, 1.45],
    marker: [3.85, 2.98, 1.3],
  },
  {
    id: 'desk',
    label: 'Desk',
    caption: 'My projects live on this computer',
    target: [0.6, 1.05, 3.7],
    focusPos: [0.6, 1.24, 2.5],
    focusLook: [0.6, 1.17, 3.75],
    marker: [0.6, 1.72, 3.6],
  },
  {
    id: 'door',
    label: 'Door',
    caption: 'Say hello on your way out',
    target: [-4, 1.2, 0.6],
    focusPos: [-1.3, 1.5, 1.05],
    focusLook: [-4, 1.32, 1.05],
    marker: [-3.85, 2.45, 0.6],
  },
]

export const STOPS: Stop[] = raw.map((s, index) => ({ ...s, index }))

/** Yaw (rotation about y) that faces `p` from the eye. 0 = looking toward -z, negative = turned right. */
export function yawTo(p: Vec3, from: Vec3 = EYE) {
  return Math.atan2(-(p[0] - from[0]), -(p[2] - from[2]))
}

export function pitchTo(p: Vec3, from: Vec3 = EYE) {
  const dx = p[0] - from[0]
  const dz = p[2] - from[2]
  return Math.atan2(p[1] - from[1], Math.hypot(dx, dz))
}

const TAU = Math.PI * 2

/** Stop yaws, unwrapped so they decrease monotonically (turning right). */
export const STOP_YAWS: number[] = (() => {
  const out: number[] = []
  for (const s of STOPS) {
    let y = yawTo(s.target)
    if (out.length) while (y > out[out.length - 1]) y -= TAU
    out.push(y)
  }
  return out
})()

export const STOP_PITCHES = STOPS.map((s) => pitchTo(s.target))

/** The equivalent of `yaw` (± 2πk) closest to `near`. */
export function nearestEquivalent(yaw: number, near: number) {
  return yaw + Math.round((near - yaw) / TAU) * TAU
}

/** Index of the stop whose yaw is closest to `yaw`, and the angular distance to it. */
export function nearestStop(yaw: number) {
  let best = 0
  let bestD = Infinity
  STOP_YAWS.forEach((sy, i) => {
    const d = Math.abs(nearestEquivalent(sy, yaw) - yaw)
    if (d < bestD) {
      bestD = d
      best = i
    }
  })
  return { index: best, distance: bestD }
}

export function stopById(id: StopId) {
  return STOPS.find((s) => s.id === id)!
}
