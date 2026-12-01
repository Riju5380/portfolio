import { RoundedBox } from '@react-three/drei'
import type { ReactNode } from 'react'
import type { Texture } from 'three'
import type { Vec3 } from './layout'

type MatProps = {
  color?: string
  rough?: number
  metal?: number
  emissive?: string
  emissiveIntensity?: number
  map?: Texture | null
  transparent?: boolean
  opacity?: number
}

export function Mat({ color = '#ffffff', rough = 0.85, metal = 0, emissive, emissiveIntensity = 1, map, transparent, opacity }: MatProps) {
  return (
    <meshStandardMaterial
      color={color}
      roughness={rough}
      metalness={metal}
      emissive={emissive ?? '#000000'}
      emissiveIntensity={emissive ? emissiveIntensity : 0}
      map={map ?? null}
      transparent={transparent}
      opacity={opacity ?? 1}
    />
  )
}

type BoxProps = MatProps & {
  size: Vec3
  position?: Vec3
  rotation?: Vec3
  /** Rounded corners (cozy look). 0 = sharp box */
  radius?: number
  cast?: boolean
  receive?: boolean
  children?: ReactNode
}

export function Box({ size, position, rotation, radius = 0, cast = true, receive = true, children, ...mat }: BoxProps) {
  if (radius > 0) {
    return (
      <RoundedBox args={size} radius={radius} smoothness={3} position={position} rotation={rotation} castShadow={cast} receiveShadow={receive}>
        {children ?? <Mat {...mat} />}
      </RoundedBox>
    )
  }
  return (
    <mesh position={position} rotation={rotation} castShadow={cast} receiveShadow={receive}>
      <boxGeometry args={size} />
      {children ?? <Mat {...mat} />}
    </mesh>
  )
}

type CylProps = MatProps & {
  /** [radiusTop, radiusBottom, height] */
  args: [number, number, number]
  position?: Vec3
  rotation?: Vec3
  segments?: number
  open?: boolean
  cast?: boolean
}

export function Cyl({ args, position, rotation, segments = 24, open = false, cast = true, ...mat }: CylProps) {
  return (
    <mesh position={position} rotation={rotation} castShadow={cast} receiveShadow>
      <cylinderGeometry args={[args[0], args[1], args[2], segments, 1, open]} />
      <Mat {...mat} />
    </mesh>
  )
}

export function Ball({ r, position, scale, ...mat }: MatProps & { r: number; position?: Vec3; scale?: Vec3 }) {
  return (
    <mesh position={position} scale={scale} castShadow receiveShadow>
      <sphereGeometry args={[r, 20, 14]} />
      <Mat {...mat} />
    </mesh>
  )
}

/** Unlit textured plane — for screens, posters, cards and signs. */
export function Sign({
  map,
  size,
  position,
  rotation,
  lit = true,
  transparent = false,
}: {
  map: Texture
  size: [number, number]
  position?: Vec3
  rotation?: Vec3
  /** true = affected by room light (paper); false = glows on its own (screens) */
  lit?: boolean
  transparent?: boolean
}) {
  return (
    <mesh position={position} rotation={rotation} receiveShadow={lit}>
      <planeGeometry args={size} />
      {lit ? (
        <meshStandardMaterial map={map} roughness={0.9} transparent={transparent} />
      ) : (
        <meshBasicMaterial map={map} toneMapped={false} transparent={transparent} />
      )}
    </mesh>
  )
}

