import { useFrame } from '@react-three/fiber'
import { useRef } from 'react'
import type { DirectionalLight, HemisphereLight, PointLight } from 'three'
import { env, sampleEnv } from '../envState'
import { rig, room } from '../store'
import { PHASE_PREVIEW_HOURS, hourDelta, localHour } from '../timeOfDay'

/** Moves the room's clock toward the visitor's local time (or a previewed time of day). */
export function EnvDriver() {
  const hour = useRef(env.hour)
  useFrame((_, dt) => {
    const o = room.get().phaseOverride
    const target = o ? PHASE_PREVIEW_HOURS[o] : localHour()
    const d = hourDelta(hour.current, target)
    if (rig.reducedMotion || Math.abs(d) < 0.01) hour.current = target
    // a quick time-lapse: up to ~5 "hours" per second
    else hour.current += Math.sign(d) * Math.min(Math.abs(d), Math.max(0.4, Math.abs(d) * 2.2) * Math.min(dt, 0.1))
    sampleEnv(env, hour.current)
  })
  return null
}

export function Lights({ lite }: { lite: boolean }) {
  const hemi = useRef<HemisphereLight>(null)
  const sun = useRef<DirectionalLight>(null)
  const desk = useRef<PointLight>(null)
  const bedside = useRef<PointLight>(null)
  const monitor = useRef<PointLight>(null)
  const fairy = useRef<PointLight>(null)

  useFrame(() => {
    const n = env.night
    if (hemi.current) {
      hemi.current.color.copy(env.amb)
      hemi.current.groundColor.copy(env.amb).multiplyScalar(0.55)
      hemi.current.intensity = env.ambI * (lite ? 1.35 : 1.1)
    }
    if (sun.current) {
      const s = sun.current
      s.color.copy(env.sun)
      s.intensity = env.sunI * (lite ? 0.55 : 1)
      // sun arcs across the window by day; moonlight comes from high left at night
      const day = 1 - n
      s.position.set(
        0.2 + env.sunX * 2.6 * day + -1.8 * n,
        2.1 + env.sunHeight * 3.2 * day + 4.5 * n,
        -9,
      )
      s.target.position.set(0.4, 0, -0.2)
      s.target.updateMatrixWorld()
    }
    if (desk.current) desk.current.intensity = 0.25 + n * 2.4
    if (bedside.current) bedside.current.intensity = 0.15 + n * 1.5
    if (monitor.current) monitor.current.intensity = 0.35 + n * 1.3
    if (fairy.current) fairy.current.intensity = n * 1.1
  })

  return (
    <>
      <hemisphereLight ref={hemi} />
      <directionalLight
        ref={sun}
        castShadow={!lite}
        shadow-mapSize={[2048, 2048]}
        shadow-bias={-0.0004}
        shadow-normalBias={0.03}
        shadow-camera-left={-7}
        shadow-camera-right={7}
        shadow-camera-top={7}
        shadow-camera-bottom={-7}
        shadow-camera-near={1}
        shadow-camera-far={25}
      />
      {/* desk lamp */}
      <pointLight ref={desk} position={[-0.02, 1.2, 3.5]} color="#ffc27a" distance={5} decay={2} />
      {/* bedside lamp */}
      <pointLight ref={bedside} position={[3.68, 0.86, -0.55]} color="#ffb870" distance={4} decay={2} />
      {/* monitor glow */}
      <pointLight ref={monitor} position={[0.6, 1.2, 3.35]} color="#8fb4ff" distance={3.5} decay={2} />
      {/* fairy lights on the journey wall */}
      <pointLight ref={fairy} position={[2.9, 2.6, 1.4]} color="#ffcf87" distance={4.5} decay={2} />
    </>
  )
}
