import { lazy, Suspense, useState } from 'react'
import { SimpleView } from './SimpleView'
import { projects } from './config/projects'

// The 3D room is loaded on demand so the simple view (and the loader) appear fast.
const RoomExperience = lazy(() => import('./room/RoomExperience'))

type Mode = 'room' | 'simple'
const KEY = 'ss-view'

function hasWebGL() {
  try {
    const c = document.createElement('canvas')
    return !!(c.getContext('webgl2') || c.getContext('webgl'))
  } catch {
    return false
  }
}

function initialMode(canRoom: boolean): Mode {
  if (!canRoom) return 'simple'
  if (location.hash === '#simple') return 'simple'
  // A direct project link (e.g. /#guruvo) lands on that project in the plain page.
  if (projects.some((p) => `#${p.slug}` === location.hash)) return 'simple'
  try {
    const saved = localStorage.getItem(KEY)
    if (saved === 'room' || saved === 'simple') return saved
  } catch {
    /* storage unavailable */
  }
  // Visitors who asked for less motion start with the simple page; they can still enter the room.
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'simple' : 'room'
}

export default function App() {
  const [canRoom] = useState(hasWebGL)
  const [mode, setMode] = useState<Mode>(() => initialMode(canRoom))

  const choose = (m: Mode) => {
    setMode(m)
    try {
      localStorage.setItem(KEY, m)
    } catch {
      /* storage unavailable */
    }
    if (m === 'simple') window.scrollTo(0, 0)
  }

  if (mode === 'simple') return <SimpleView canRoom={canRoom} onRoom={() => choose('room')} />
  return (
    <Suspense fallback={<div className="fixed inset-0 bg-bg" />}>
      <RoomExperience onSimple={() => choose('simple')} />
    </Suspense>
  )
}
