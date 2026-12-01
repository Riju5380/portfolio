import { useFrame } from '@react-three/fiber'
import { useMemo, useRef } from 'react'
import { Vector3, type Group, type Mesh, type MeshBasicMaterial, type MeshStandardMaterial } from 'three'
import { env } from '../envState'
import { stopById } from '../layout'
import { Ball, Box, Cyl, Sign } from '../parts'
import { rig, room } from '../store'
import { site } from '../../config/site'
import { dreamIcon, gameCover, ridePoster, zzz } from '../textures'
import { Hotspot } from './Hotspot'

const bedView = new Vector3(...stopById('bed').focusPos)
// face the cloud toward where the visitor stands
// rotation that points the cloud's local -x at the viewer: atan2(dz, -dx) of (viewer - cloud)
const CLOUD_YAW = Math.atan2(0.5 - -1.85, 2.75 - 0.1)

/** Bed, nightstand, lamp, and a dream cloud with my hobbies floating above the pillow. */
export function BedArea() {
  const poster = useMemo(() => ridePoster(), [])
  const lampMat = useRef<MeshStandardMaterial>(null)
  useFrame(() => {
    if (lampMat.current) lampMat.current.emissiveIntensity = 0.25 + env.night * 1.6
  })
  return (
    <Hotspot id="bed">
      <group>
        {/* bed frame — headboard against the right wall */}
        <Box size={[2.1, 0.28, 1.62]} position={[2.9, 0.24, -1.8]} color="#8a5a3b" radius={0.04} />
        {[
          [1.9, -2.55],
          [1.9, -1.05],
        ].map(([x, z], i) => (
          <Box key={i} size={[0.08, 0.12, 0.08]} position={[x, 0.06, z]} color="#6b4428" />
        ))}
        <Box size={[0.1, 1.15, 1.7]} position={[3.92, 0.6, -1.8]} color="#8a5a3b" radius={0.05} />
        <Box size={[0.06, 0.7, 1.4]} position={[3.86, 0.78, -1.8]} color="#a8754d" radius={0.04} />
        {/* mattress */}
        <Box size={[2.0, 0.22, 1.52]} position={[2.88, 0.48, -1.8]} color="#f4efe6" radius={0.08} />
        {/* blanket */}
        <Box size={[1.42, 0.08, 1.6]} position={[2.42, 0.6, -1.8]} color="#e0a458" radius={0.04} />
        <Box size={[0.08, 0.32, 1.6]} position={[1.74, 0.46, -1.8]} color="#d4974a" radius={0.035} />
        <Box size={[0.22, 0.09, 1.6]} position={[3.18, 0.61, -1.8]} color="#f2e9dc" radius={0.04} />
        {/* pillows */}
        <Box size={[0.4, 0.14, 0.62]} position={[3.58, 0.66, -2.17]} color="#ffffff" radius={0.07} />
        <Box size={[0.4, 0.14, 0.62]} position={[3.58, 0.66, -1.43]} color="#cfe0f2" radius={0.07} />
        {/* poster above the bed */}
        <Box size={[0.03, 0.66, 0.94]} position={[3.97, 1.72, -1.8]} color="#2b2620" />
        <Sign map={poster} size={[0.88, 0.6]} position={[3.95, 1.72, -1.8]} rotation={[0, -Math.PI / 2, 0]} />

        {/* nightstand + lamp + camera */}
        <Box size={[0.48, 0.5, 0.46]} position={[3.7, 0.25, -0.62]} color="#a8754d" radius={0.03} />
        <Box size={[0.02, 0.12, 0.3]} position={[3.45, 0.32, -0.62]} color="#8a5a3b" />
        <Cyl args={[0.07, 0.09, 0.05]} position={[3.76, 0.525, -0.5]} color="#2f4858" />
        <Cyl args={[0.012, 0.012, 0.22]} position={[3.76, 0.66, -0.5]} color="#2f4858" />
        <mesh position={[3.76, 0.83, -0.5]}>
          <cylinderGeometry args={[0.09, 0.15, 0.18, 24, 1, true]} />
          <meshStandardMaterial ref={lampMat} color="#f7e3c0" emissive="#ffc27a" side={2} roughness={0.8} />
        </mesh>
        <group position={[3.6, 0.5, -0.74]} rotation={[0, 0.5, 0]}>
          <Box size={[0.1, 0.08, 0.15]} position={[0, 0.04, 0]} color="#232323" radius={0.012} rough={0.5} />
          <Cyl args={[0.035, 0.035, 0.07]} position={[-0.07, 0.04, 0]} rotation={[0, 0, Math.PI / 2]} color="#111" rough={0.3} />
        </group>

        <GameShelf />
        <Controller />
        <DreamCloud />
      </group>
    </Hotspot>
  )
}

/** Wall shelf beside the window with my favourite games on display. */
function GameShelf() {
  const covers = useMemo(() => site.games.map((g) => gameCover(g)), [])
  return (
    <group position={[2.78, 1.42, -3.86]}>
      <Box size={[1.0, 0.035, 0.24]} color="#a8754d" />
      <Box size={[0.03, 0.12, 0.2]} position={[-0.42, -0.07, -0.01]} color="#8a5a3b" />
      <Box size={[0.03, 0.12, 0.2]} position={[0.42, -0.07, -0.01]} color="#8a5a3b" />
      {covers.map((tex, i) => (
        <group key={i} position={[(i - 1) * 0.31, 0.175, 0.01]} rotation={[-0.12, (1 - i) * 0.08, 0]}>
          <Box size={[0.25, 0.32, 0.02]} color="#101114" rough={0.4} radius={0.006} />
          <Sign map={tex} size={[0.24, 0.31]} position={[0, 0, 0.0105]} />
        </group>
      ))}
    </group>
  )
}

/** A game controller left on the blanket. */
function Controller() {
  return (
    <group position={[2.25, 0.665, -1.35]} rotation={[0, 0.7, 0]}>
      <Box size={[0.17, 0.035, 0.09]} color="#1c1d22" radius={0.015} rough={0.4} />
      <Ball r={0.035} position={[-0.07, -0.002, 0.04]} color="#1c1d22" rough={0.4} scale={[1, 0.55, 1.3]} />
      <Ball r={0.035} position={[0.07, -0.002, 0.04]} color="#1c1d22" rough={0.4} scale={[1, 0.55, 1.3]} />
      <Cyl args={[0.012, 0.012, 0.016]} position={[-0.035, 0.022, 0.015]} color="#3a3d45" />
      <Cyl args={[0.012, 0.012, 0.016]} position={[0.035, 0.022, 0.015]} color="#3a3d45" />
      <Box size={[0.03, 0.004, 0.012]} position={[0, 0.019, -0.02]} color="#7fd1c8" emissive="#7fd1c8" emissiveIntensity={0.8} cast={false} />
    </group>
  )
}

function DreamCloud() {
  const group = useRef<Group>(null)
  const icons = useMemo(() => [dreamIcon('camera'), dreamIcon('bike'), dreamIcon('gamepad')], [])
  const z = useMemo(() => zzz(), [])
  const zRefs = useRef<(Mesh | null)[]>([])
  const iconRefs = useRef<(Mesh | null)[]>([])
  const cloudMats = useRef<MeshStandardMaterial[]>([])

  useFrame((state) => {
    const t = state.clock.elapsedTime
    const focused = room.get().focus === 'bed'
    const still = rig.reducedMotion
    if (group.current) {
      group.current.position.y = 2.3 + (still ? 0 : Math.sin(t * 0.8) * 0.04)
      const s = group.current.scale.x + ((focused ? 1.08 : 1) - group.current.scale.x) * 0.06
      group.current.scale.setScalar(s)
    }
    for (const m of cloudMats.current) m.emissiveIntensity = 0.55 + env.night * 0.25
    iconRefs.current.forEach((m, i) => {
      if (!m) return
      m.lookAt(bedView)
      if (!still) m.position.y = Math.sin(t * 1.2 + i * 2) * 0.015
    })
    zRefs.current.forEach((m, i) => {
      if (!m) return
      const p = still ? 0.5 : (t * 0.25 + i / 3) % 1
      m.position.set(3.45 - p * 0.35, 0.85 + p * 0.9, -1.78 + Math.sin(p * 6 + i) * 0.08)
      m.scale.setScalar(0.08 + p * 0.1)
      ;(m.material as MeshBasicMaterial).opacity = Math.sin(p * Math.PI) * 0.9
      m.lookAt(bedView)
    })
  })

  // Local space: z = across (left → right as seen from the room), -x = toward the viewer.
  const puffs: [number, number, number, number][] = [
    [0.06, 0, 0, 0.36],
    [0.04, -0.06, 0.38, 0.3],
    [0.04, -0.06, -0.38, 0.3],
    [0.08, 0.2, 0.18, 0.28],
    [0.08, 0.22, -0.16, 0.27],
    [0.04, -0.1, 0.66, 0.21],
    [0.04, -0.1, -0.66, 0.21],
    [0.16, 0.05, 0, 0.32],
  ]

  return (
    <>
      {/* turned so its wide side faces the room */}
      <group ref={group} position={[2.75, 2.3, -1.85]} rotation={[0, CLOUD_YAW, 0]}>
        {puffs.map(([x, y, zz, r], i) => (
          <mesh key={i} position={[x, y, zz]} scale={[0.7, 0.85, 1.1]}>
            <sphereGeometry args={[r, 20, 14]} />
            <meshStandardMaterial
              ref={(m) => {
                if (m && !cloudMats.current.includes(m)) cloudMats.current.push(m)
              }}
              color="#ffffff"
              emissive="#ffffff"
              roughness={1}
            />
          </mesh>
        ))}
        {/* the three dreams, sitting on the face of the cloud */}
        {icons.map((tex, i) => (
          <group key={i} position={[-0.3, i === 1 ? 0.07 : -0.01, (i - 1) * 0.3]}>
            <mesh
              ref={(m) => {
                iconRefs.current[i] = m
              }}
            >
              <planeGeometry args={[0.22, 0.22]} />
              <meshBasicMaterial map={tex} transparent toneMapped={false} />
            </mesh>
          </group>
        ))}
      </group>
      {/* thought bubbles from the pillow up to the cloud */}
      <Ball r={0.035} position={[3.3, 1.05, -1.8]} color="#ffffff" emissive="#dfe8ff" emissiveIntensity={0.3} />
      <Ball r={0.055} position={[3.15, 1.4, -1.82]} color="#ffffff" emissive="#dfe8ff" emissiveIntensity={0.3} />
      <Ball r={0.08} position={[3.0, 1.8, -1.84]} color="#ffffff" emissive="#dfe8ff" emissiveIntensity={0.3} />
      {[0, 1, 2].map((i) => (
        <mesh
          key={i}
          ref={(m) => {
            zRefs.current[i] = m
          }}
        >
          <planeGeometry args={[1, 1]} />
          <meshBasicMaterial map={z} transparent toneMapped={false} depthWrite={false} color="#cfd9ff" />
        </mesh>
      ))}
    </>
  )
}
