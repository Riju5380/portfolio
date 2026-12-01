import { useTexture } from '@react-three/drei'
import { useFrame } from '@react-three/fiber'
import { useMemo, useRef } from 'react'
import { SRGBColorSpace, type MeshStandardMaterial } from 'three'
import { stockLearnScreens } from '../../config/projects'
import { env } from '../envState'
import { Ball, Box, Cyl, Sign } from '../parts'
import { BOOK_COLORS, seeded } from '../util'
import { deskPoster, keyboardKeys, monitorScreen, skillNotes } from '../textures'
import { Hotspot } from './Hotspot'

const BACK = 3.97 // back wall surface (z)
const FACE_ROOM: [number, number, number] = [0, Math.PI, 0]

/** Desk with the computer (projects), a phone running StockLearn, and sticky notes with my skills. */
export function DeskArea() {
  const screen = useMemo(() => monitorScreen(), [])
  const keys = useMemo(() => keyboardKeys(), [])
  const poster = useMemo(() => deskPoster(), [])
  const notes = useMemo(() => skillNotes(), [])
  const phone = useTexture(stockLearnScreens.dashboard.src, (t) => {
    t.colorSpace = SRGBColorSpace
  })

  const lampMat = useRef<MeshStandardMaterial>(null)
  const towerMat = useRef<MeshStandardMaterial>(null)
  useFrame((state) => {
    if (lampMat.current) lampMat.current.emissiveIntensity = 0.6 + env.night * 2.4
    if (towerMat.current) towerMat.current.emissiveIntensity = 1.2 + Math.sin(state.clock.elapsedTime * 1.4) * 0.5
  })

  const notePlaces = useMemo(() => {
    const rnd = seeded(9)
    const left = [
      [-1.3, 1.55],
      [-0.98, 1.6],
      [-1.2, 1.26],
      [-0.9, 1.3],
    ]
    const right = [
      [1.95, 1.58],
      [2.27, 1.52],
      [2.05, 1.27],
      [2.37, 1.22],
    ]
    return [...left, ...right].map(([x, y]) => ({ x, y, r: (rnd() - 0.5) * 0.18 }))
  }, [])

  const books = useMemo(() => {
    const rnd = seeded(77)
    const out: { x: number; w: number; h: number; c: string }[] = []
    for (let i = 0, x = -0.25; i < 9; i++) {
      const w = 0.04 + rnd() * 0.04
      out.push({ x: x + w / 2, w, h: 0.2 + rnd() * 0.08, c: BOOK_COLORS[Math.floor(rnd() * BOOK_COLORS.length)] })
      x += w + 0.005
    }
    return out
  }, [])

  return (
    <Hotspot id="desk">
      <group>
        {/* poster + shelf on the accent wall */}
        <Sign map={poster} size={[1.4, 0.55]} position={[0.6, 2.5, BACK - 0.01]} rotation={FACE_ROOM} />
        <Box size={[1.9, 0.04, 0.24]} position={[0.6, 1.86, BACK - 0.12]} color="#c49a6c" />
        {books.map((b, i) => (
          <Box key={i} size={[b.w, b.h, 0.18]} position={[b.x, 1.88 + b.h / 2, BACK - 0.12]} color={b.c} />
        ))}
        <Cyl args={[0.07, 0.055, 0.12]} position={[1.3, 1.94, BACK - 0.12]} color="#e9e2d5" />
        <Ball r={0.09} position={[1.3, 2.06, BACK - 0.12]} color="#4f772d" scale={[1.2, 1, 1.2]} />
        <Box size={[0.16, 0.12, 0.16]} position={[0.9, 1.94, BACK - 0.12]} color="#e0a458" radius={0.02} />

        {/* skills as sticky notes */}
        {notes.map((tex, i) => (
          <Sign key={i} map={tex} size={[0.22, 0.22]} position={[notePlaces[i].x, notePlaces[i].y, BACK - 0.005 - i * 0.0005]} rotation={[0, Math.PI, notePlaces[i].r]} />
        ))}

        {/* desk */}
        <Box size={[2.15, 0.05, 0.72]} position={[0.6, 0.745, 3.58]} color="#c49a6c" radius={0.015} rough={0.6} />
        {[
          [-0.4, 3.3],
          [-0.4, 3.88],
          [1.6, 3.3],
          [1.6, 3.88],
        ].map(([x, z], i) => (
          <Box key={i} size={[0.05, 0.72, 0.05]} position={[x, 0.36, z]} color="#2b2d33" metal={0.4} rough={0.5} />
        ))}
        <Box size={[0.5, 0.18, 0.62]} position={[-0.12, 0.62, 3.58]} color="#b38a5e" radius={0.01} />
        <Box size={[0.08, 0.02, 0.012]} position={[-0.12, 0.62, 3.265]} color="#2b2d33" />

        {/* monitor */}
        <Box size={[0.3, 0.02, 0.2]} position={[0.6, 0.78, 3.74]} color="#1c1d22" radius={0.008} metal={0.4} rough={0.4} />
        <Box size={[0.05, 0.34, 0.03]} position={[0.6, 0.94, 3.78]} color="#1c1d22" metal={0.4} rough={0.4} />
        <Box size={[1.08, 0.64, 0.04]} position={[0.6, 1.22, 3.74]} color="#17181c" radius={0.015} rough={0.4} />
        <Sign map={screen} size={[1.02, 0.578]} position={[0.6, 1.225, 3.717]} rotation={FACE_ROOM} lit={false} />
        {/* rubber duck on the monitor — every developer needs one */}
        <group position={[0.98, 1.56, 3.74]} rotation={[0, Math.PI + 0.5, 0]}>
          <Ball r={0.05} position={[0, 0.04, 0]} color="#ffd23f" rough={0.4} scale={[1.2, 0.9, 1]} />
          <Ball r={0.032} position={[0.035, 0.1, 0]} color="#ffd23f" rough={0.4} />
          <Box size={[0.03, 0.012, 0.025]} position={[0.07, 0.095, 0]} color="#f08a24" />
          <Ball r={0.006} position={[0.055, 0.112, 0.016]} color="#111" />
          <Ball r={0.006} position={[0.055, 0.112, -0.016]} color="#111" />
        </group>

        {/* keyboard + mouse */}
        <mesh position={[0.56, 0.783, 3.38]} rotation={[-Math.PI / 2, 0, Math.PI]} castShadow>
          <boxGeometry args={[0.52, 0.17, 0.025]} />
          <meshStandardMaterial attach="material" map={keys} roughness={0.6} />
        </mesh>
        <Box size={[0.06, 0.03, 0.1]} position={[1.0, 0.785, 3.4]} color="#2a2d34" radius={0.014} rough={0.4} />

        {/* phone on a stand, running StockLearn */}
        <group position={[1.32, 0.77, 3.56]} rotation={[0, Math.PI - 0.3, 0]}>
          <Box size={[0.1, 0.06, 0.08]} position={[0, 0.03, 0.02]} color="#d9cfc0" radius={0.01} />
          <group position={[0, 0.17, 0]} rotation={[-0.22, 0, 0]}>
            <Box size={[0.12, 0.25, 0.012]} color="#111216" radius={0.012} rough={0.3} />
            <mesh position={[0, 0, 0.007]}>
              <planeGeometry args={[0.108, 0.226]} />
              <meshBasicMaterial map={phone} toneMapped={false} />
            </mesh>
          </group>
        </group>

        {/* mug */}
        <group position={[0.02, 0.77, 3.42]}>
          <Cyl args={[0.045, 0.04, 0.1]} position={[0, 0.05, 0]} color="#ee6c4d" rough={0.4} />
          <mesh position={[-0.05, 0.05, 0]} rotation={[0, 0, 0]}>
            <torusGeometry args={[0.025, 0.008, 8, 16]} />
            <meshStandardMaterial color="#ee6c4d" roughness={0.4} />
          </mesh>
          <Cyl args={[0.04, 0.04, 0.005]} position={[0, 0.095, 0]} color="#4a2c1a" />
        </group>

        {/* desk lamp */}
        <group position={[-0.25, 0.77, 3.72]}>
          <Cyl args={[0.08, 0.09, 0.03]} position={[0, 0.015, 0]} color="#2f4858" metal={0.3} rough={0.5} />
          <Box size={[0.025, 0.36, 0.025]} position={[0, 0.2, -0.04]} rotation={[-0.25, 0, 0]} color="#2f4858" />
          <Box size={[0.025, 0.3, 0.025]} position={[0.08, 0.42, -0.14]} rotation={[0.3, 0, -0.9]} color="#2f4858" />
          <mesh position={[0.21, 0.44, -0.2]} rotation={[0.35, 0, -0.5]}>
            <coneGeometry args={[0.09, 0.14, 24, 1, true]} />
            <meshStandardMaterial color="#2f4858" side={2} />
          </mesh>
          <mesh position={[0.22, 0.41, -0.21]}>
            <sphereGeometry args={[0.035, 12, 10]} />
            <meshStandardMaterial ref={lampMat} color="#fff3d6" emissive="#ffc27a" />
          </mesh>
        </group>

        {/* computer tower with a soft glow strip */}
        <Box size={[0.22, 0.5, 0.48]} position={[1.35, 0.26, 3.64]} color="#1c1d22" radius={0.02} rough={0.4} />
        <mesh position={[1.35, 0.26, 3.395]}>
          <boxGeometry args={[0.02, 0.4, 0.005]} />
          <meshStandardMaterial ref={towerMat} color="#0b3b46" emissive="#4fd1e8" />
        </mesh>

        <Chair />
      </group>
    </Hotspot>
  )
}

function Chair() {
  return (
    <group position={[1.55, 0, 2.75]} rotation={[0, 0.7, 0]}>
      {Array.from({ length: 5 }, (_, i) => (
        <Box key={i} size={[0.03, 0.03, 0.3]} position={[Math.sin((i / 5) * Math.PI * 2) * 0.15, 0.05, Math.cos((i / 5) * Math.PI * 2) * 0.15]} rotation={[0, (i / 5) * Math.PI * 2, 0]} color="#1c1d22" />
      ))}
      <Cyl args={[0.025, 0.025, 0.4]} position={[0, 0.25, 0]} color="#55575e" metal={0.6} rough={0.3} />
      <Box size={[0.52, 0.08, 0.5]} position={[0, 0.48, 0]} color="#2f4858" radius={0.04} />
      <Box size={[0.5, 0.6, 0.07]} position={[0, 0.85, 0.24]} rotation={[-0.12, 0, 0]} color="#2f4858" radius={0.04} />
      <Box size={[0.3, 0.12, 0.05]} position={[0, 0.78, 0.2]} rotation={[-0.12, 0, 0]} color="#ee6c4d" radius={0.02} />
    </group>
  )
}
