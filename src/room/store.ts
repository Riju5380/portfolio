import { useSyncExternalStore } from 'react'
import { STOP_YAWS, STOPS, nearestEquivalent, nearestStop, type StopId } from './layout'
import type { Phase } from './timeOfDay'

// Two kinds of shared state:
//  - `room`: React-visible UI state (which stop is focused, the time preview…)
//  - `rig`:  per-frame camera values, mutated directly without re-rendering React

export type RoomState = {
  /** The object the visitor walked up to (panel open), or null when turning around */
  focus: StopId | null
  /** Stop currently faced */
  active: number
  /** Scene has rendered its first frame */
  ready: boolean
  /** Visitor previewing another time of day; null = their real local time */
  phaseOverride: Phase | null
  /** Welcome card dismissed */
  welcomed: boolean
  /** Project selected on the computer */
  project: string
  /** Object under the pointer */
  hover: StopId | null
}

// ?time=dawn|day|sunset|night previews the room at that time (handy for sharing)
const urlTime = typeof location !== 'undefined' ? new URLSearchParams(location.search).get('time') : null
const initialPhase: Phase | null = urlTime && ['dawn', 'day', 'sunset', 'night'].includes(urlTime) ? (urlTime as Phase) : null

let state: RoomState = {
  focus: null,
  active: 0,
  ready: false,
  phaseOverride: initialPhase,
  welcomed: false,
  project: '',
  hover: null,
}

const listeners = new Set<() => void>()

export const room = {
  get: () => state,
  set(patch: Partial<RoomState>) {
    state = { ...state, ...patch }
    listeners.forEach((l) => l())
  },
  subscribe(l: () => void) {
    listeners.add(l)
    return () => {
      listeners.delete(l)
    }
  },
}

export function useRoom<T>(select: (s: RoomState) => T): T {
  return useSyncExternalStore(room.subscribe, () => select(state))
}

export const rig = {
  /** Where the visitor is turning to (radians, continuous — not wrapped) */
  targetYaw: STOP_YAWS[0],
  /** Current, smoothed yaw. Starts facing into the room from the door. */
  yaw: -Math.PI / 2,
  pitch: 0,
  /** Pointer position, -1..1, for a gentle look-around on desktop */
  pointerX: 0,
  pointerY: 0,
  /** 0 → 1 while walking in from the door */
  intro: 0,
  reducedMotion: false,
  lite: false,
}

/** Pointer gesture info shared with click handlers (a drag is not a click). */
export const input = { dragged: false }

export const actions = {
  turnTo(index: number) {
    const i = ((index % STOPS.length) + STOPS.length) % STOPS.length
    rig.targetYaw = nearestEquivalent(STOP_YAWS[i], rig.targetYaw)
  },
  /** +1 = turn right to the next stop, -1 = turn left */
  step(dir: 1 | -1) {
    const { index } = nearestStop(rig.targetYaw)
    const s = room.get()
    const from = s.focus ? STOPS.findIndex((x) => x.id === s.focus) : index
    const next = (from + dir + STOPS.length) % STOPS.length
    actions.turnTo(next)
    if (s.focus) room.set({ focus: STOPS[next].id })
    room.set({ welcomed: true })
  },
  snap() {
    actions.turnTo(nearestStop(rig.targetYaw).index)
  },
  focus(id: StopId) {
    const stop = STOPS.find((s) => s.id === id)!
    actions.turnTo(stop.index)
    room.set({ focus: id, welcomed: true })
  },
  unfocus() {
    if (room.get().focus) room.set({ focus: null })
  },
}
