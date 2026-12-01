import { Html } from '@react-three/drei'
import { MousePointerClick } from 'lucide-react'
import type { ThreeEvent } from '@react-three/fiber'
import type { ReactNode } from 'react'
import { STOPS, type StopId } from '../layout'
import { actions, input, room, useRoom } from '../store'

/** Makes everything inside it clickable: click → walk up to this object. */
export function Hotspot({ id, children }: { id: StopId; children: ReactNode }) {
  const over = (e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation()
    if (room.get().hover !== id) room.set({ hover: id })
    document.body.style.cursor = 'pointer'
  }
  const out = () => {
    if (room.get().hover === id) room.set({ hover: null })
    document.body.style.cursor = ''
  }
  const click = (e: ThreeEvent<MouseEvent>) => {
    e.stopPropagation()
    if (input.dragged) return
    actions.focus(id)
  }
  return (
    <group onPointerOver={over} onPointerOut={out} onClick={click}>
      {children}
    </group>
  )
}

/** Floating labels above each object. They're real buttons, so they work with a keyboard too. */
export function Markers() {
  const focus = useRoom((s) => s.focus)
  const active = useRoom((s) => s.active)
  const hover = useRoom((s) => s.hover)
  const ready = useRoom((s) => s.ready)
  if (focus || !ready) return null
  return (
    <>
      {STOPS.map((s) => {
        const on = s.index === active || hover === s.id
        return (
          <Html key={s.id} position={s.marker} center zIndexRange={[30, 10]} style={{ pointerEvents: 'none' }}>
            <button
              type="button"
              tabIndex={-1}
              onClick={() => actions.focus(s.id)}
              className={`marker pointer-events-auto ${on ? 'marker-on' : ''}`}
              aria-label={`Look closer at the ${s.label.toLowerCase()}`}
            >
              <MousePointerClick className="size-3.5 shrink-0" strokeWidth={2} aria-hidden="true" />
              <span>{s.label}</span>
            </button>
          </Html>
        )
      })}
    </>
  )
}
