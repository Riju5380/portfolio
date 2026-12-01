import { Canvas } from '@react-three/fiber'
import { useReducedMotion } from 'motion/react'
import { NeutralToneMapping } from 'three'
import { Suspense, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Hud } from './Hud'
import { ENTRY } from './layout'
import { Panels } from './Panels'
import { Scene } from './Scene'
import { actions, input, rig, room, useRoom } from './store'
import { FONT } from './textures'
import { useRoomInput } from './useRoomInput'

const isLite = () =>
  window.matchMedia('(pointer: coarse)').matches || window.innerWidth < 768 || (navigator.hardwareConcurrency ?? 8) <= 4

/** Canvas text needs the web fonts loaded first, or it falls back to system fonts. */
function useFontsReady() {
  const [ready, setReady] = useState(false)
  useEffect(() => {
    const loads = [`700 64px ${FONT.display}`, `500 32px ${FONT.sans}`, `600 32px ${FONT.sans}`, `600 22px ${FONT.mono}`].map((f) => document.fonts.load(f))
    const timeout = new Promise((r) => setTimeout(r, 2500))
    Promise.race([Promise.all(loads), timeout]).finally(() => setReady(true))
  }, [])
  return ready
}

export default function RoomExperience({ onSimple }: { onSimple: () => void }) {
  const [lite] = useState(isLite)
  const reduce = useReducedMotion() ?? false
  const fontsReady = useFontsReady()
  const wrap = useRef<HTMLDivElement>(null)
  const ready = useRoom((s) => s.ready)

  useLayoutEffect(() => {
    rig.lite = lite
    rig.reducedMotion = reduce
  }, [lite, reduce])
  useRoomInput(wrap)

  useEffect(() => {
    document.documentElement.style.overflow = 'hidden'
    return () => {
      document.documentElement.style.overflow = ''
      document.body.style.cursor = ''
      room.set({ ready: false, focus: null })
    }
  }, [])

  return (
    <div className="fixed inset-0 overflow-hidden bg-[#0d0f1a]">
      <div
        ref={wrap}
        className="absolute inset-0 touch-none select-none"
        role="img"
        aria-label="A 3D view of Srijit’s room. Use the Room navigation at the bottom, the arrow keys, or scroll to look around."
      >
        {fontsReady && (
          <Canvas
            shadows={lite ? false : 'percentage'}
            dpr={lite ? [1, 1.5] : [1, 2]}
            gl={{ antialias: true, powerPreference: 'high-performance' }}
            camera={{ position: ENTRY, fov: 55 }}
            onCreated={({ gl }) => {
              gl.toneMapping = NeutralToneMapping
            }}
            onPointerMissed={() => {
              if (!input.dragged) actions.unfocus()
            }}
          >
            <color attach="background" args={['#0d0f1a']} />
            <Suspense fallback={null}>
              <Scene lite={lite} />
            </Suspense>
          </Canvas>
        )}
      </div>
      <Hud onSimple={onSimple} />
      <Panels />
      <Loader done={ready} />
    </div>
  )
}

function Loader({ done }: { done: boolean }) {
  const [gone, setGone] = useState(false)
  useEffect(() => {
    if (!done) return
    const t = setTimeout(() => setGone(true), 900)
    return () => clearTimeout(t)
  }, [done])
  if (gone) return null
  return (
    <div
      className={`fixed inset-0 z-50 grid place-items-center bg-bg transition-opacity duration-700 ${done ? 'pointer-events-none opacity-0' : 'opacity-100'}`}
      role="status"
      aria-live="polite"
    >
      <div className="flex flex-col items-center gap-5 text-center">
        <svg viewBox="0 0 64 32" className="key-turn h-8 w-16 text-amber" aria-hidden="true">
          <circle cx="12" cy="16" r="9" fill="none" stroke="currentColor" strokeWidth="4" />
          <path d="M21 16h36M47 16v8M55 16v6" stroke="currentColor" strokeWidth="4" strokeLinecap="round" fill="none" />
        </svg>
        <div>
          <p className="font-display text-xl font-semibold text-ink">Srijit’s room</p>
          <p className="mt-1 text-sm text-muted">{done ? 'Come on in…' : 'Unlocking the door…'}</p>
        </div>
      </div>
    </div>
  )
}
