import { useFrame } from '@react-three/fiber'
import { useMemo, useRef } from 'react'
import type { Group, MeshBasicMaterial, PointLight } from 'three'
import { Ball, Box, Cyl, Sign } from '../parts'
import { rig, room } from '../store'
import { doorHanger, welcomeMat } from '../textures'
import { Hotspot } from './Hotspot'

const TRIM = '#f7f1e6'

/** The way out: a door with a thank-you hanger. It's open while you walk in, and opens a crack to say goodbye. */
export function DoorArea() {
  const hinge = useRef<Group>(null)
  const hall = useRef<PointLight>(null)
  const hallMat = useRef<MeshBasicMaterial>(null)
  const hanger = useMemo(() => doorHanger(), [])
  const mat = useMemo(() => welcomeMat(), [])

  useFrame((_, dt) => {
    const s = room.get()
    const target = rig.intro < 0.55 ? 1.35 : s.focus === 'door' ? 0.42 : 0
    if (hinge.current) {
      const k = rig.reducedMotion ? 1 : 1 - Math.exp(-3 * Math.min(dt, 0.1))
      hinge.current.rotation.y += (target - hinge.current.rotation.y) * k
      const open = Math.min(1, hinge.current.rotation.y / 0.5)
      if (hall.current) hall.current.intensity = open * 3
      if (hallMat.current) hallMat.current.opacity = 0.35 + open * 0.65
    }
  })

  return (
    <Hotspot id="door">
      <group>
        {/* warm hallway seen through the doorway */}
        <mesh position={[-5.1, 1.1, 0.6]} rotation={[0, Math.PI / 2, 0]}>
          <planeGeometry args={[2.2, 2.4]} />
          <meshBasicMaterial ref={hallMat} color="#ffe2b6" toneMapped={false} transparent />
        </mesh>
        <mesh position={[-4.6, 0.001, 0.6]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[1.2, 1.2]} />
          <meshStandardMaterial color="#c9a27a" />
        </mesh>
        <Box size={[1.1, 2.3, 0.05]} position={[-4.6, 1.15, 0.07]} color="#e9dfcd" cast={false} />
        <Box size={[1.1, 2.3, 0.05]} position={[-4.6, 1.15, 1.13]} color="#e9dfcd" cast={false} />
        <pointLight ref={hall} position={[-4.5, 1.9, 0.6]} color="#ffcf96" distance={5} decay={2} intensity={0} />

        {/* casing */}
        <Box size={[0.05, 2.25, 0.08]} position={[-3.98, 1.12, 0.06]} color={TRIM} />
        <Box size={[0.05, 2.25, 0.08]} position={[-3.98, 1.12, 1.14]} color={TRIM} />
        <Box size={[0.05, 0.08, 1.16]} position={[-3.98, 2.2, 0.6]} color={TRIM} />

        {/* the door, hinged at z = 0.12 */}
        <group ref={hinge} position={[-4.0, 0, 0.12]} rotation={[0, 1.35, 0]}>
          <Box size={[0.05, 2.12, 0.96]} position={[0, 1.07, 0.48]} color="#a0673f" />
          {[
            [1.55, 0.6],
            [0.6, 0.85],
          ].map(([y, h], i) => (
            <Box key={i} size={[0.012, h, 0.7]} position={[0.03, y, 0.48]} color="#8f5a35" />
          ))}
          <Ball r={0.035} position={[0.06, 1.0, 0.86]} color="#d4a84f" metal={0.7} rough={0.3} />
          <Ball r={0.035} position={[-0.06, 1.0, 0.86]} color="#d4a84f" metal={0.7} rough={0.3} />
          {/* "thank you" hanger on the knob */}
          <group position={[0.07, 0.83, 0.86]} rotation={[0, Math.PI / 2, 0]}>
            <Sign map={hanger} size={[0.2, 0.347]} transparent />
          </group>
        </group>

        {/* welcome mat */}
        <Sign map={mat} size={[0.95, 0.6]} position={[-3.45, 0.006, 0.6]} rotation={[-Math.PI / 2, 0, Math.PI / 2]} />

        {/* coat hooks: riding helmet and bike key */}
        <Box size={[0.03, 0.06, 0.7]} position={[-3.98, 1.78, 1.85]} color="#8a5a3b" />
        {[1.65, 1.85, 2.05].map((z) => (
          <Cyl key={z} args={[0.01, 0.01, 0.08]} position={[-3.93, 1.78, z]} rotation={[0, 0, Math.PI / 2]} color="#d4a84f" metal={0.6} />
        ))}
        <Helmet />
        <BikeKey />
      </group>
    </Hotspot>
  )
}

/** Full-face riding helmet hanging from the first hook by its chin strap. Front = local +x. */
function Helmet() {
  const R = 0.15
  const shell = { color: '#c62828', roughness: 0.22, metalness: 0.1 }
  return (
    <group>
      {/* chin strap up to the hook */}
      <Cyl args={[0.005, 0.005, 0.27]} position={[-3.9, 1.64, 1.65]} rotation={[0.05, 0, 0.12]} color="#1c1d22" />
      <group position={[-3.79, 1.52, 1.64]} rotation={[0, 0.3, -0.12]} scale={[1.1, 1, 0.94]}>
        {/* shell, open at the neck */}
        <mesh castShadow>
          <sphereGeometry args={[R, 36, 24, 0, Math.PI * 2, 0, Math.PI * 0.8]} />
          <meshStandardMaterial {...shell} side={2} />
        </mesh>
        {/* tinted visor across the face */}
        <mesh>
          <sphereGeometry args={[R * 1.02, 36, 10, Math.PI - 0.9, 1.8, Math.PI * 0.33, Math.PI * 0.2]} />
          <meshStandardMaterial color="#14161c" roughness={0.05} metalness={0.6} side={2} />
        </mesh>
        {/* visor pivots */}
        {[-1, 1].map((s) => (
          <mesh key={s} position={[0.02, -0.005, s * R * 0.99]} rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.022, 0.022, 0.012, 20]} />
            <meshStandardMaterial color="#2a2c33" roughness={0.4} />
          </mesh>
        ))}
        {/* centre stripe over the top, front and back */}
        {[Math.PI - 0.1, -0.1].map((start) => (
          <mesh key={start}>
            <sphereGeometry args={[R * 1.006, 8, 16, start, 0.2, 0.02, Math.PI * 0.3]} />
            <meshStandardMaterial color="#fbf1de" roughness={0.3} side={2} />
          </mesh>
        ))}
        {/* chin vent and rear spoiler */}
        <mesh position={[R * 0.93, -0.075, 0]} rotation={[0, 0, -0.5]}>
          <boxGeometry args={[0.012, 0.03, 0.06]} />
          <meshStandardMaterial color="#1c1d22" />
        </mesh>
        <mesh position={[-R * 0.86, 0.07, 0]} rotation={[0, 0, 0.5]}>
          <boxGeometry args={[0.02, 0.05, 0.1]} />
          <meshStandardMaterial color="#1c1d22" roughness={0.4} />
        </mesh>
        {/* padded neck roll */}
        <mesh position={[0, -R * 0.81, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[R * 0.59, 0.016, 10, 32]} />
          <meshStandardMaterial color="#1c1d22" roughness={0.9} />
        </mesh>
      </group>
    </group>
  )
}

/** Bike key with a leather tag, hanging on the middle hook. Built flat, then turned to face the room. */
function BikeKey() {
  const steel = { color: '#c9ccd2', metal: 0.85, rough: 0.25 }
  return (
    <group position={[-3.9, 1.785, 1.85]} rotation={[0, Math.PI / 2, 0]} scale={1.9}>
      <mesh position={[0, -0.018, 0]}>
        <torusGeometry args={[0.018, 0.003, 8, 24]} />
        <meshStandardMaterial color={steel.color} metalness={steel.metal} roughness={steel.rough} />
      </mesh>
      <group position={[0.006, -0.036, 0]} rotation={[0, 0, 0.12]}>
        <Box size={[0.032, 0.045, 0.012]} position={[0, -0.024, 0]} color="#16171b" radius={0.006} rough={0.5} cast={false} />
        <Ball r={0.006} position={[0, -0.02, 0.0065]} color="#c62828" rough={0.3} />
        <Box size={[0.012, 0.05, 0.003]} position={[0, -0.07, 0]} {...steel} cast={false} />
        <Box size={[0.005, 0.012, 0.0035]} position={[0.006, -0.085, 0]} {...steel} cast={false} />
      </group>
      <group position={[-0.012, -0.034, 0.004]} rotation={[0, 0, -0.28]}>
        <Box size={[0.022, 0.05, 0.004]} position={[0, -0.022, 0]} color="#b5562e" radius={0.0018} rough={0.8} cast={false} />
      </group>
    </group>
  )
}
