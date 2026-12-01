import { Moon, Sun, Sunrise, Sunset } from 'lucide-react'
import { useEffect, useState } from 'react'
import { useRoom } from '../room/store'
import { localHour, phaseForHour, type Phase } from '../room/timeOfDay'

export function useClock() {
  const [now, setNow] = useState(() => new Date())
  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 30_000)
    return () => clearInterval(t)
  }, [])
  return now
}

export const PHASE_ICONS = { dawn: Sunrise, day: Sun, sunset: Sunset, night: Moon } satisfies Record<Phase, unknown>

/** Current phase of the room: the previewed one, or the visitor's own. */
export function useRoomPhase() {
  const now = useClock()
  const override = useRoom((s) => s.phaseOverride)
  const own = phaseForHour(localHour(now))
  return { now, own, phase: override ?? own, override }
}

