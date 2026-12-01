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

        {/* hooks with a riding helmet and jacket */}
        <Box size={[0.03, 0.06, 0.7]} position={[-3.98, 1.78, 1.85]} color="#8a5a3b" />
        {[1.65, 1.85, 2.05].map((z) => (
          <Cyl key={z} args={[0.01, 0.01, 0.08]} position={[-3.93, 1.78, z]} rotation={[0, 0, Math.PI / 2]} color="#d4a84f" metal={0.6} />
        ))}
        <Cyl args={[0.004, 0.004, 0.1]} position={[-3.9, 1.73, 1.65]} color="#111" />
        <group position={[-3.82, 1.52, 1.65]} rotation={[0, 0, -0.12]} scale={[1, 1, 1.08]}>
          <mesh castShadow>
            <sphereGeometry args={[0.15, 28, 18, 0, Math.PI * 2, 0, Math.PI * 0.62]} />
            <meshStandardMaterial color="#d62828" roughness={0.3} side={2} />
          </mesh>
          <mesh>
            <sphereGeometry args={[0.153, 28, 8, Math.PI - 0.95, 1.9, Math.PI * 0.3, Math.PI * 0.24]} />
            <meshStandardMaterial color="#15161a" roughness={0.1} metalness={0.3} side={2} />
          </mesh>
          <mesh rotation={[0, 0, 0]}>
            <sphereGeometry args={[0.152, 28, 4, 0, Math.PI * 2, Math.PI * 0.16, Math.PI * 0.05]} />
            <meshStandardMaterial color="#fbf1de" roughness={0.5} side={2} />
          </mesh>
        </group>
      </group>
    </Hotspot>
  )
}
