import { useFrame } from '@react-three/fiber'
import { useMemo, useRef } from 'react'
import { AdditiveBlending, BufferGeometry, Color, Float32BufferAttribute, type Group, type Mesh, type MeshBasicMaterial, type MeshStandardMaterial, type PointsMaterial } from 'three'
import { env } from '../envState'
import { seeded } from '../util'
import { cityWindows, softGlow } from '../textures'

// Everything seen through the window: sky gradient, sun / moon, stars, clouds,
// trees and a small skyline whose windows light up at night.

const skyVertex = /* glsl */ `
  varying float vY;
  void main() {
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vY = wp.y;
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`
const skyFragment = /* glsl */ `
  uniform vec3 uTop;
  uniform vec3 uBottom;
  varying float vY;
  void main() {
    float t = smoothstep(0.2, 5.5, vY);
    gl_FragColor = vec4(mix(uBottom, uTop, t), 1.0);
    #include <colorspace_fragment>
  }
`

const white = new Color('#ffffff')

export function Outside() {
  const uniforms = useMemo(() => ({ uTop: { value: env.skyTop }, uBottom: { value: env.skyBottom } }), [])
  const sunRef = useRef<Mesh>(null)
  const sunGlow = useRef<Mesh>(null)
  const moonRef = useRef<Group>(null)
  const stars = useRef<PointsMaterial>(null)
  const clouds = useRef<Group>(null)
  const cloudMats = useRef<MeshBasicMaterial[]>([])
  const buildingMats = useRef<MeshStandardMaterial[]>([])

  const glow = useMemo(() => softGlow('#fff3c4'), [])
  const moonGlow = useMemo(() => softGlow('#cfd9ff'), [])

  const starGeo = useMemo(() => {
    const rnd = seeded(3)
    const pts: number[] = []
    for (let i = 0; i < 160; i++) pts.push(-9 + rnd() * 18, 2 + rnd() * 9, -11.6)
    const g = new BufferGeometry()
    g.setAttribute('position', new Float32BufferAttribute(pts, 3))
    return g
  }, [])

  const buildings = useMemo(() => {
    const rnd = seeded(11)
    const out: { x: number; z: number; w: number; d: number; top: number; tex: ReturnType<typeof cityWindows> }[] = []
    let x = -7
    let i = 0
    while (x < 7.5) {
      const w = 0.9 + rnd() * 1.3
      out.push({ x: x + w / 2, z: -7.6 - rnd() * 2, w, d: 1 + rnd(), top: 0.55 + rnd() * 1.6, tex: cityWindows(20 + i++) })
      x += w + 0.08
    }
    return out
  }, [])

  const trees = useMemo(() => {
    const rnd = seeded(5)
    return Array.from({ length: 11 }, (_, i) => ({ x: -5 + i * 1.0 + rnd() * 0.4, y: 0.3 + rnd() * 0.35, r: 0.32 + rnd() * 0.22 }))
  }, [])

  useFrame((state, dt) => {
    const day = 1 - env.night
    if (sunRef.current && sunGlow.current) {
      const x = 0.2 + env.sunX * 3.2
      const y = 0.9 + env.sunHeight * 3.4
      sunRef.current.position.set(x, y, -11.5)
      sunGlow.current.position.set(x, y, -11.45)
      const vis = Math.min(1, env.sunHeight * 4) * day
      ;(sunRef.current.material as MeshBasicMaterial).color.copy(env.sun).lerp(white, 0.4)
      ;(sunRef.current.material as MeshBasicMaterial).opacity = vis
      ;(sunGlow.current.material as MeshBasicMaterial).opacity = vis * 0.9
    }
    if (moonRef.current) {
      moonRef.current.visible = env.night > 0.3
      moonRef.current.children.forEach((c) => {
        const m = (c as Mesh).material as MeshBasicMaterial
        m.opacity = Math.max(0, (env.night - 0.3) / 0.7) * (m.userData.max ?? 1)
      })
    }
    if (stars.current) stars.current.opacity = Math.pow(env.night, 2)
    if (clouds.current) {
      clouds.current.position.x = Math.sin(state.clock.elapsedTime * 0.03) * 1.2
      for (const m of cloudMats.current) {
        m.color.copy(white).lerp(env.skyBottom, 0.35 + env.night * 0.4)
        m.opacity = 0.25 + day * 0.65
      }
    }
    for (const m of buildingMats.current) m.emissiveIntensity = env.night * 1.6
    void dt
  })

  return (
    <group>
      {/* sky */}
      <mesh position={[0, 3, -12]}>
        <planeGeometry args={[44, 26]} />
        <shaderMaterial vertexShader={skyVertex} fragmentShader={skyFragment} uniforms={uniforms} depthWrite={false} />
      </mesh>
      <points geometry={starGeo}>
        <pointsMaterial ref={stars} color="#ffffff" size={0.07} sizeAttenuation transparent opacity={0} toneMapped={false} depthWrite={false} />
      </points>
      {/* sun */}
      <mesh ref={sunGlow}>
        <planeGeometry args={[3.2, 3.2]} />
        <meshBasicMaterial map={glow} transparent depthWrite={false} blending={AdditiveBlending} toneMapped={false} />
      </mesh>
      <mesh ref={sunRef}>
        <circleGeometry args={[0.42, 40]} />
        <meshBasicMaterial transparent toneMapped={false} />
      </mesh>
      {/* moon */}
      <group ref={moonRef} position={[-1.3, 3.5, -11.5]}>
        <mesh position={[0, 0, 0.05]}>
          <planeGeometry args={[2.6, 2.6]} />
          <meshBasicMaterial map={moonGlow} transparent depthWrite={false} blending={AdditiveBlending} toneMapped={false} userData={{ max: 0.55 }} />
        </mesh>
        <mesh position={[0, 0, 0.1]}>
          <circleGeometry args={[0.36, 40]} />
          <meshBasicMaterial color="#f3f0e2" transparent toneMapped={false} />
        </mesh>
        <mesh position={[0.15, 0.1, 0.11]}>
          <circleGeometry args={[0.07, 20]} />
          <meshBasicMaterial color="#d9d4c2" transparent toneMapped={false} />
        </mesh>
        <mesh position={[-0.1, -0.12, 0.11]}>
          <circleGeometry args={[0.05, 20]} />
          <meshBasicMaterial color="#d9d4c2" transparent toneMapped={false} />
        </mesh>
      </group>
      {/* clouds */}
      <group ref={clouds}>
        {[
          [-2.6, 3.9, -10.6, 1],
          [1.6, 4.5, -10.8, 1.3],
          [3.8, 3.4, -10.4, 0.8],
        ].map(([x, y, z, s], i) => (
          <group key={i} position={[x, y, z]} scale={s}>
            {[
              [0, 0, 0, 0.5],
              [0.5, -0.08, 0, 0.38],
              [-0.5, -0.1, 0, 0.36],
              [0.25, 0.22, 0, 0.36],
            ].map(([cx, cy, cz, r], j) => (
              <mesh key={j} position={[cx, cy, cz]} scale={[1, 0.62, 0.4]}>
                <sphereGeometry args={[r, 16, 12]} />
                <meshBasicMaterial
                  ref={(m) => {
                    if (m && !cloudMats.current.includes(m)) cloudMats.current.push(m)
                  }}
                  transparent
                  toneMapped={false}
                  depthWrite={false}
                />
              </mesh>
            ))}
          </group>
        ))}
      </group>
      {/* skyline */}
      {buildings.map((b, i) => (
        <mesh key={i} position={[b.x, b.top - 4, b.z]}>
          <boxGeometry args={[b.w, 8, b.d]} />
          <meshStandardMaterial
            ref={(m) => {
              if (m && !buildingMats.current.includes(m)) buildingMats.current.push(m)
            }}
            color={i % 3 === 0 ? '#8b96a8' : i % 3 === 1 ? '#a3a0b5' : '#7f8ea0'}
            roughness={1}
            emissive="#ffe0a8"
            emissiveMap={b.tex}
            emissiveIntensity={0}
          />
        </mesh>
      ))}
      {/* trees and ground */}
      {trees.map((t, i) => (
        <group key={i} position={[t.x, 0, -6 - (i % 2) * 0.5]}>
          <mesh position={[0, t.y, 0]} scale={[1, 1.1, 1]}>
            <sphereGeometry args={[t.r, 14, 10]} />
            <meshStandardMaterial color={i % 2 ? '#4f772d' : '#5f8a3a'} roughness={1} />
          </mesh>
        </group>
      ))}
      <mesh position={[0, -0.6, -9]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[30, 12]} />
        <meshStandardMaterial color="#5c6e55" roughness={1} />
      </mesh>
    </group>
  )
}
