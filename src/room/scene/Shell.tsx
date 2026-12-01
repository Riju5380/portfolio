import { useFrame } from '@react-three/fiber'
import { useMemo, useRef } from 'react'
import type { Group } from 'three'
import { env } from '../envState'
import { Ball, Box, Cyl, Sign } from '../parts'
import { BOOK_COLORS, seeded } from '../util'
import { clockFace, rug, woodFloor } from '../textures'
import { Hotspot } from './Hotspot'

const WALL = '#e9dfcd'
const ACCENT = '#2f4858'
const TRIM = '#f7f1e6'
const T = 0.15 // wall thickness

/** Floor, ceiling and the four walls, with openings for the window and the door. */
export function Shell() {
  const floor = useMemo(() => woodFloor(), [])
  const rugTex = useMemo(() => rug(), [])
  return (
    <group>
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[8, 8]} />
        <meshStandardMaterial map={floor} roughness={0.7} />
      </mesh>
      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 3.2, 0]}>
        <planeGeometry args={[8, 8]} />
        <meshStandardMaterial color="#f3ece0" roughness={1} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0.3, 0.004, 0.55]} receiveShadow>
        <planeGeometry args={[3.4, 2.5]} />
        <meshStandardMaterial map={rugTex} roughness={1} transparent />
      </mesh>

      {/* front wall (window: x -1.0 → 1.4, y 1.0 → 2.5) */}
      <Box size={[3.15, 3.2, T]} position={[-2.575, 1.6, -4 - T / 2]} color={WALL} rough={1} />
      <Box size={[2.75, 3.2, T]} position={[2.775, 1.6, -4 - T / 2]} color={WALL} rough={1} />
      <Box size={[2.4, 1.0, T]} position={[0.2, 0.5, -4 - T / 2]} color={WALL} rough={1} />
      <Box size={[2.4, 0.7, T]} position={[0.2, 2.85, -4 - T / 2]} color={WALL} rough={1} />
      {/* right wall */}
      <Box size={[T, 3.2, 8.3]} position={[4 + T / 2, 1.6, 0]} color={WALL} rough={1} />
      {/* back wall (accent, behind the desk) */}
      <Box size={[8.3, 3.2, T]} position={[0, 1.6, 4 + T / 2]} color={ACCENT} rough={1} />
      {/* left wall (door: z 0.1 → 1.1, height 2.15) */}
      <Box size={[T, 3.2, 4.25]} position={[-4 - T / 2, 1.6, -2.025]} color={WALL} rough={1} />
      <Box size={[T, 3.2, 3.05]} position={[-4 - T / 2, 1.6, 2.625]} color={WALL} rough={1} />
      <Box size={[T, 1.05, 1.0]} position={[-4 - T / 2, 2.675, 0.6]} color={WALL} rough={1} />

      {/* baseboards */}
      <Box size={[8, 0.1, 0.02]} position={[0, 0.05, -3.99]} color={TRIM} cast={false} />
      <Box size={[8, 0.1, 0.02]} position={[0, 0.05, 3.99]} color="#24394a" cast={false} />
      <Box size={[0.02, 0.1, 8]} position={[3.99, 0.05, 0]} color={TRIM} cast={false} />
      <Box size={[0.02, 0.1, 4.1]} position={[-3.99, 0.05, -1.95]} color={TRIM} cast={false} />
      <Box size={[0.02, 0.1, 2.9]} position={[-3.99, 0.05, 2.55]} color={TRIM} cast={false} />

      <PendantLamp />
      <WallClock />
      <Bookshelf />
      <FloorPlant position={[-3.45, 0, 3.45]} scale={1.15} />
      <FloorPlant position={[3.45, 0, 3.5]} scale={0.9} />
    </group>
  )
}

/** Window with frame, sill, curtains and a little plant — the "window" stop. */
export function WindowUnit() {
  return (
    <Hotspot id="window">
      <group>
        {/* frame */}
        <Box size={[2.56, 0.08, 0.18]} position={[0.2, 2.54, -3.98]} color={TRIM} />
        <Box size={[2.56, 0.08, 0.18]} position={[0.2, 0.96, -3.98]} color={TRIM} />
        <Box size={[0.08, 1.6, 0.18]} position={[-1.04, 1.75, -3.98]} color={TRIM} />
        <Box size={[0.08, 1.6, 0.18]} position={[1.44, 1.75, -3.98]} color={TRIM} />
        <Box size={[0.05, 1.5, 0.08]} position={[0.2, 1.75, -4.0]} color={TRIM} />
        <Box size={[2.4, 0.05, 0.08]} position={[0.2, 1.85, -4.0]} color={TRIM} />
        {/* glass */}
        <mesh position={[0.2, 1.75, -4.02]}>
          <planeGeometry args={[2.4, 1.5]} />
          <meshBasicMaterial color="#dff1ff" transparent opacity={0.06} depthWrite={false} />
        </mesh>
        {/* sill */}
        <Box size={[2.8, 0.06, 0.3]} position={[0.2, 0.95, -3.86]} color={TRIM} radius={0.02} />
        {/* plants + camera on the sill */}
        <Cyl args={[0.09, 0.07, 0.16]} position={[-0.7, 1.06, -3.85]} color="#c8553d" />
        <Ball r={0.12} position={[-0.7, 1.24, -3.85]} color="#5b8e7d" scale={[1, 1.2, 1]} />
        <Cyl args={[0.06, 0.05, 0.11]} position={[1.1, 1.035, -3.86]} color="#f2d0a4" />
        <Ball r={0.08} position={[1.1, 1.15, -3.86]} color="#4f772d" scale={[1.2, 0.9, 1.2]} />
        {/* curtains */}
        <Curtain x={-1.32} />
        <Curtain x={1.72} />
        <Cyl args={[0.02, 0.02, 3.6]} position={[0.2, 2.78, -3.88]} rotation={[0, 0, Math.PI / 2]} color="#6b4a2e" metal={0.3} />
      </group>
    </Hotspot>
  )
}

function Curtain({ x }: { x: number }) {
  return (
    <group position={[x, 1.78, -3.86]}>
      {Array.from({ length: 6 }, (_, i) => (
        <Cyl key={i} args={[0.045, 0.06, 1.95]} position={[(i - 2.5) * 0.075, 0, (i % 2) * 0.03]} color={i % 2 ? '#d9734e' : '#c9643f'} rough={1} segments={10} />
      ))}
    </group>
  )
}

function PendantLamp() {
  return (
    <group position={[0, 3.2, 0.4]}>
      <Cyl args={[0.006, 0.006, 0.5]} position={[0, -0.25, 0]} color="#222" cast={false} />
      <Cyl args={[0.1, 0.28, 0.22]} position={[0, -0.6, 0]} color="#f2d0a4" open rough={0.6} cast={false} />
      <Ball r={0.06} position={[0, -0.66, 0]} color="#fff3d6" emissive="#ffd9a0" emissiveIntensity={1.2} />
    </group>
  )
}

/** Wall clock that shows the room's time — the visitor's local time. */
function WallClock() {
  const face = useMemo(() => clockFace(), [])
  const hourHand = useRef<Group>(null)
  const minHand = useRef<Group>(null)
  useFrame(() => {
    const h = env.hour
    if (hourHand.current) hourHand.current.rotation.z = -((h % 12) / 12) * Math.PI * 2
    if (minHand.current) minHand.current.rotation.z = -(h % 1) * Math.PI * 2
  })
  return (
    <group position={[2.75, 2.2, -3.97]}>
      <Cyl args={[0.3, 0.3, 0.05]} rotation={[Math.PI / 2, 0, 0]} color="#2f4858" metal={0.2} rough={0.5} />
      <Sign map={face} size={[0.54, 0.54]} position={[0, 0, 0.03]} />
      <group ref={hourHand} position={[0, 0, 0.035]}>
        <Box size={[0.025, 0.15, 0.008]} position={[0, 0.06, 0]} color="#1f2a36" cast={false} />
      </group>
      <group ref={minHand} position={[0, 0, 0.042]}>
        <Box size={[0.016, 0.22, 0.008]} position={[0, 0.09, 0]} color="#ee6c4d" cast={false} />
      </group>
      <Ball r={0.018} position={[0, 0, 0.05]} color="#1f2a36" />
    </group>
  )
}

function Bookshelf() {
  const books = useMemo(() => {
    const rnd = seeded(42)
    const out: { z: number; y: number; h: number; w: number; c: string; tilt: number }[] = []
    for (const y of [0.08, 0.56, 1.04]) {
      let z = -3.08
      while (z < -1.8) {
        if (rnd() > 0.85) {
          z += 0.18
          continue
        }
        const w = 0.04 + rnd() * 0.05
        const h = 0.26 + rnd() * 0.14
        out.push({ z: z + w / 2, y, h, w, c: BOOK_COLORS[Math.floor(rnd() * BOOK_COLORS.length)], tilt: rnd() > 0.92 ? 0.25 : 0 })
        z += w + 0.004
      }
    }
    return out
  }, [])
  const X = -3.8
  return (
    <group>
      <Box size={[0.36, 1.92, 0.04]} position={[X, 0.96, -3.2]} color="#9c6b45" />
      <Box size={[0.36, 1.92, 0.04]} position={[X, 0.96, -1.6]} color="#9c6b45" />
      {[0.04, 0.52, 1.0, 1.48, 1.9].map((y) => (
        <Box key={y} size={[0.36, 0.04, 1.6]} position={[X, y, -2.4]} color="#a8754d" />
      ))}
      <Box size={[0.02, 1.92, 1.6]} position={[-3.98, 0.96, -2.4]} color="#8a5a3b" cast={false} />
      {books.map((b, i) => (
        <Box key={i} size={[0.26, b.h, b.w]} position={[X, b.y + b.h / 2, b.z]} rotation={[b.tilt, 0, 0]} color={b.c} />
      ))}
      {/* top shelf: plant, camera, small box */}
      <Cyl args={[0.08, 0.06, 0.14]} position={[X, 1.55 + 0.02, -1.85]} color="#f2e9dc" />
      <Ball r={0.11} position={[X, 1.72, -1.85]} color="#5b8e7d" scale={[1, 1.3, 1]} />
      <group position={[X + 0.02, 1.56, -2.6]}>
        <Box size={[0.12, 0.1, 0.18]} position={[0, 0.05, 0]} color="#232323" radius={0.015} rough={0.5} />
        <Cyl args={[0.045, 0.045, 0.08]} position={[0.08, 0.05, 0]} rotation={[0, 0, Math.PI / 2]} color="#111" rough={0.3} />
      </group>
      <Box size={[0.22, 0.12, 0.26]} position={[X, 1.56, -3.0]} color="#e0a458" radius={0.02} />
      {/* on top */}
      <Cyl args={[0.1, 0.08, 0.16]} position={[X, 2.0, -2.9]} color="#c8553d" />
      {[-0.08, 0, 0.08].map((dz, i) => (
        <Ball key={i} r={0.07} position={[X + (i - 1) * 0.04, 2.14 + (i % 2) * 0.06, -2.9 + dz]} color="#4f772d" scale={[1, 1.6, 1]} />
      ))}
    </group>
  )
}

function FloorPlant({ position, scale = 1 }: { position: [number, number, number]; scale?: number }) {
  return (
    <group position={position} scale={scale}>
      <Cyl args={[0.2, 0.16, 0.4]} position={[0, 0.2, 0]} color="#e9e2d5" rough={0.6} />
      <Cyl args={[0.025, 0.03, 0.7]} position={[0, 0.7, 0]} color="#6b4a2e" />
      {[
        [0, 1.15, 0, 0.32],
        [0.18, 0.95, 0.1, 0.24],
        [-0.16, 0.98, -0.08, 0.25],
        [0.05, 1.35, -0.1, 0.22],
        [-0.1, 1.25, 0.14, 0.2],
      ].map(([x, y, z, r], i) => (
        <Ball key={i} r={r} position={[x, y, z]} color={i % 2 ? '#4f772d' : '#5f8a3a'} scale={[1, 0.85, 1]} />
      ))}
    </group>
  )
}
