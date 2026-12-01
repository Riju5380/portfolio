import { useFrame, useThree } from '@react-three/fiber'
import { useEffect, useRef } from 'react'
import { PerspectiveCamera, Vector3 } from 'three'
import { ENTRY, EYE, STOP_PITCHES, STOPS, nearestStop, stopById, type StopId } from './layout'
import { rig, room } from './store'

const eye = new Vector3(...EYE)
const entry = new Vector3(...ENTRY)
const tmpLook = new Vector3()
const overviewLook = new Vector3()
const focusPos = new Vector3()
const focusLook = new Vector3()
const pos = new Vector3()

const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2)

/** Drives the camera: turning in place, walking up to objects, and the walk-in intro. */
export function CameraRig() {
  const get = useThree((s) => s.get)
  const size = useThree((s) => s.size)
  const blend = useRef(0)
  const lastFocus = useRef<StopId>('window')
  const offset = useRef({ x: 0, y: 0 })

  useEffect(() => {
    const camera = get().camera as PerspectiveCamera
    const aspect = size.width / size.height
    camera.fov = aspect < 0.7 ? 74 : aspect < 1.1 ? 64 : 54
    camera.near = 0.05
    camera.far = 60
    camera.updateProjectionMatrix()
  }, [get, size.width, size.height])

  useFrame((state, rawDt) => {
    const camera = state.camera as PerspectiveCamera
    const dt = Math.min(rawDt, 0.1)
    const s = room.get()
    const rm = rig.reducedMotion
    const k = (lambda: number) => (rm ? 1 : 1 - Math.exp(-lambda * dt))

    // Walk-in intro
    if (s.ready && rig.intro < 1) rig.intro = rm ? 1 : Math.min(1, rig.intro + dt / 2.6)

    // Turning
    rig.yaw += (rig.targetYaw - rig.yaw) * k(4.2)
    const { index } = nearestStop(rig.yaw)
    rig.pitch += (STOP_PITCHES[index] - rig.pitch) * k(3)

    const px = rig.pointerX
    const py = rig.pointerY
    const yaw = rig.yaw - px * 0.07
    const pitch = rig.pitch - py * 0.045
    const cp = Math.cos(pitch)
    overviewLook.set(-Math.sin(yaw) * cp, Math.sin(pitch), -Math.cos(yaw) * cp)

    // Walking up to an object
    if (s.focus) lastFocus.current = s.focus
    blend.current += ((s.focus ? 1 : 0) - blend.current) * k(2.6)
    const b = ease(Math.min(1, Math.max(0, blend.current)))
    const stop = stopById(lastFocus.current)

    pos.copy(entry).lerp(eye, ease(rig.intro))
    overviewLook.multiplyScalar(3.6).add(pos)

    focusPos.set(...stop.focusPos)
    focusLook.set(...stop.focusLook)
    // small look-around while focused too
    focusLook.x += px * 0.08
    focusLook.y -= py * 0.05

    camera.position.copy(pos).lerp(focusPos, b)
    tmpLook.copy(overviewLook).lerp(focusLook, b)
    camera.lookAt(tmpLook)

    // Shift the picture so the object sits beside the info panel
    const wide = size.width >= 900
    const side = s.focus && s.focus !== 'desk'
    const tx = side && wide ? 0.19 : 0
    const ty = side && !wide ? 0.2 : 0
    offset.current.x += (tx - offset.current.x) * k(3)
    offset.current.y += (ty - offset.current.y) * k(3)
    const { x, y } = offset.current
    if (Math.abs(x) < 1e-4 && Math.abs(y) < 1e-4) {
      if (camera.view?.enabled) camera.clearViewOffset()
    } else {
      camera.setViewOffset(size.width, size.height, x * size.width, y * size.height, size.width, size.height)
    }

    if (index !== s.active && !s.focus) room.set({ active: index })
    if (s.focus) {
      const fi = STOPS.findIndex((x) => x.id === s.focus)
      if (fi !== s.active) room.set({ active: fi })
    }
  })

  return null
}
