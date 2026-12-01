import { useFrame } from '@react-three/fiber'
import { useMemo, useRef } from 'react'
import { CatmullRomCurve3, Vector3, type MeshStandardMaterial } from 'three'
import { site } from '../../config/site'
import { env } from '../envState'
import { Ball, Box, Cyl, Sign } from '../parts'
import { journeyCard, journeyTitle } from '../textures'
import { Hotspot } from './Hotspot'

const X = 3.97 // wall surface
const FRAME_Z = [-0.3, 0.83, 1.96, 3.09]
const FRAME_Y = [1.6, 1.9, 1.6, 1.9]
const W = 0.92
const H = 0.66

/** Framed cards for each step of the journey, joined by a red string, under fairy lights. */
export function JourneyWall() {
  const cards = useMemo(() => site.journey.map((j) => journeyCard(j)), [])
  const title = useMemo(() => journeyTitle(), [])

  const yarn = useMemo(() => {
    // runs just in front of the wall, behind the frames — visible in the gaps between cards
    const pts = FRAME_Z.map((z, i) => new Vector3(X - 0.01, FRAME_Y[i], z))
    return new CatmullRomCurve3(pts, false, 'catmullrom', 0.2)
  }, [])

  const fairy = useMemo(() => {
    const a = new Vector3(X - 0.05, 2.98, -0.85)
    const b = new Vector3(X - 0.05, 2.98, 3.6)
    const mid = a.clone().lerp(b, 0.5).add(new Vector3(-0.06, -0.24, 0))
    const curve = new CatmullRomCurve3([a, a.clone().lerp(mid, 0.5).add(new Vector3(0, -0.05, 0)), mid, mid.clone().lerp(b, 0.5).add(new Vector3(0, -0.05, 0)), b])
    return { curve, bulbs: curve.getSpacedPoints(24).slice(1, -1) }
  }, [])

  const bulbMats = useRef<MeshStandardMaterial[]>([])
  useFrame((state) => {
    const t = state.clock.elapsedTime
    bulbMats.current.forEach((m, i) => {
      m.emissiveIntensity = (0.6 + env.night * 3) * (0.85 + Math.sin(t * 1.5 + i * 1.3) * 0.15)
    })
  })

  return (
    <Hotspot id="wall">
      <group>
        {/* title board */}
        <Box size={[0.03, 0.3, 1.56]} position={[X - 0.01, 2.6, 1.4]} color="#6b4428" />
        <Sign map={title} size={[1.5, 0.29]} position={[X - 0.03, 2.6, 1.4]} rotation={[0, -Math.PI / 2, 0]} />

        {cards.map((tex, i) => (
          <group key={i} position={[X, FRAME_Y[i], FRAME_Z[i]]}>
            <Box size={[0.04, H + 0.08, W + 0.08]} position={[-0.02, 0, 0]} color={site.journey[i].kind === 'education' ? '#2b2620' : '#7a4e2d'} radius={0.01} />
            <Sign map={tex} size={[W, H]} position={[-0.045, 0, 0]} rotation={[0, -Math.PI / 2, 0]} />
            <Ball r={0.02} position={[-0.06, H / 2 - 0.02, 0]} color="#d62828" rough={0.4} />
          </group>
        ))}

        <mesh>
          <tubeGeometry args={[yarn, 120, 0.008, 6, false]} />
          <meshStandardMaterial color="#d62828" roughness={0.8} />
        </mesh>

        {/* fairy lights */}
        <mesh>
          <tubeGeometry args={[fairy.curve, 80, 0.004, 5, false]} />
          <meshStandardMaterial color="#3a3a3a" />
        </mesh>
        {fairy.bulbs.map((p, i) => (
          <mesh key={i} position={[p.x, p.y - 0.025, p.z]}>
            <sphereGeometry args={[0.022, 10, 8]} />
            <meshStandardMaterial
              ref={(m) => {
                if (m && !bulbMats.current.includes(m)) bulbMats.current[i] = m
              }}
              color="#fff2cf"
              emissive={i % 3 === 0 ? '#ffb86b' : i % 3 === 1 ? '#ffd98a' : '#ff9f7a'}
            />
          </mesh>
        ))}

        {/* floating shelf with a graduation cap */}
        <Box size={[0.22, 0.04, 2.2]} position={[X - 0.11, 1.0, 1.3]} color="#a8754d" />
        <group position={[X - 0.12, 1.02, 0.5]}>
          <Cyl args={[0.09, 0.1, 0.07]} position={[0, 0.035, 0]} color="#1f2a36" />
          <Box size={[0.26, 0.015, 0.26]} position={[0, 0.08, 0]} rotation={[0, Math.PI / 4, 0]} color="#1f2a36" />
          <Ball r={0.015} position={[0, 0.095, 0]} color="#e0a458" />
          <Cyl args={[0.004, 0.004, 0.12]} position={[0.08, 0.03, 0.06]} color="#e0a458" />
        </group>
        {[
          ['#2d6a8a', 0.05],
          ['#c8553d', 0.06],
          ['#e0a458', 0.045],
        ].map(([c, h], i) => (
          <Box key={i} size={[0.17, h as number, 0.24]} position={[X - 0.11, 1.02 + 0.025 + i * 0.055, 1.6]} rotation={[0, i * 0.15, 0]} color={c as string} />
        ))}
        <Cyl args={[0.06, 0.05, 0.1]} position={[X - 0.11, 1.07, 2.25]} color="#f2e9dc" />
        <Ball r={0.08} position={[X - 0.11, 1.2, 2.25]} color="#5b8e7d" scale={[1, 1.3, 1]} />
      </group>
    </Hotspot>
  )
}
