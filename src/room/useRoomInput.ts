import { useEffect, type RefObject } from 'react'
import { STOPS } from './layout'
import { actions, input, rig, room } from './store'

/**
 * Scroll, swipe, drag and keyboard → turning around the room.
 * Scrolling down / swiping left turns right (window → bed → wall → desk → door → window…).
 */
export function useRoomInput(ref: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const el = ref.current
    if (!el) return
    let snapTimer: ReturnType<typeof setTimeout> | undefined
    let wheelAccum = 0
    let wheelReset: ReturnType<typeof setTimeout> | undefined
    const scheduleSnap = (ms = 240) => {
      clearTimeout(snapTimer)
      snapTimer = setTimeout(() => actions.snap(), ms)
    }
    const welcome = () => {
      if (!room.get().welcomed) room.set({ welcomed: true })
    }

    const onWheel = (e: WheelEvent) => {
      e.preventDefault()
      let d = Math.abs(e.deltaY) >= Math.abs(e.deltaX) ? e.deltaY : e.deltaX
      if (e.deltaMode === 1) d *= 16
      if (room.get().focus) {
        // a deliberate scroll over the room steps back out
        wheelAccum += d
        clearTimeout(wheelReset)
        wheelReset = setTimeout(() => (wheelAccum = 0), 300)
        if (Math.abs(wheelAccum) > 160) {
          wheelAccum = 0
          actions.unfocus()
        }
        return
      }
      welcome()
      rig.targetYaw -= Math.max(-120, Math.min(120, d)) * 0.0032
      scheduleSnap()
    }

    // pointer drag / swipe
    let down: { x: number; y: number; lastX: number; id: number; t: number; yaw: number } | null = null
    const onDown = (e: PointerEvent) => {
      if ((e.target as HTMLElement).closest('button, a')) return
      down = { x: e.clientX, y: e.clientY, lastX: e.clientX, id: e.pointerId, t: performance.now(), yaw: rig.targetYaw }
      input.dragged = false
    }
    const onMove = (e: PointerEvent) => {
      if (e.pointerType === 'mouse' && !rig.lite) {
        rig.pointerX = (e.clientX / window.innerWidth) * 2 - 1
        rig.pointerY = (e.clientY / window.innerHeight) * 2 - 1
      }
      if (!down || e.pointerId !== down.id) return
      const dx = e.clientX - down.x
      if (!input.dragged && Math.abs(dx) > 8) {
        input.dragged = true
        welcome()
      }
      if (input.dragged && !room.get().focus) {
        rig.targetYaw += (e.clientX - down.lastX) * (rig.lite ? 0.007 : 0.0045)
      }
      down.lastX = e.clientX
    }
    const onUp = (e: PointerEvent) => {
      if (!down || e.pointerId !== down.id) return
      const dx = e.clientX - down.x
      const dy = e.clientY - down.y
      const fast = performance.now() - down.t < 450
      if (input.dragged) {
        if (room.get().focus) {
          // swipe while looking closely → next / previous object
          if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy)) actions.step(dx < 0 ? 1 : -1)
        } else if (fast && Math.abs(dx) > 40) {
          // flick: go to the next stop in that direction
          rig.targetYaw = down.yaw
          actions.step(dx < 0 ? 1 : -1)
        } else scheduleSnap(80)
      }
      down = null
      // let the click handler see `dragged` first
      setTimeout(() => (input.dragged = false), 0)
    }
    const onLeave = () => {
      rig.pointerX = 0
      rig.pointerY = 0
    }

    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement
      if (e.metaKey || e.ctrlKey || e.altKey) return
      if (e.key === 'Escape') return actions.unfocus()
      if (t.closest('input, textarea, select, [contenteditable], [role="tablist"], [data-own-keys]')) return
      const s = room.get()
      switch (e.key) {
        case 'ArrowRight':
        case 'd':
        case 'D':
          e.preventDefault()
          actions.step(1)
          break
        case 'ArrowLeft':
        case 'a':
        case 'A':
          e.preventDefault()
          actions.step(-1)
          break
        case 'Escape':
          actions.unfocus()
          break
        case 'Enter':
          if (t === document.body && !s.focus) {
            e.preventDefault()
            actions.focus(STOPS[s.active].id)
          }
          break
        default:
          if (/^[1-5]$/.test(e.key)) actions.focus(STOPS[Number(e.key) - 1].id)
      }
    }

    el.addEventListener('wheel', onWheel, { passive: false })
    el.addEventListener('pointerdown', onDown)
    window.addEventListener('pointermove', onMove)
    window.addEventListener('pointerup', onUp)
    window.addEventListener('pointercancel', onUp)
    document.documentElement.addEventListener('pointerleave', onLeave)
    window.addEventListener('keydown', onKey)
    return () => {
      clearTimeout(snapTimer)
      clearTimeout(wheelReset)
      el.removeEventListener('wheel', onWheel)
      el.removeEventListener('pointerdown', onDown)
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerup', onUp)
      window.removeEventListener('pointercancel', onUp)
      document.documentElement.removeEventListener('pointerleave', onLeave)
      window.removeEventListener('keydown', onKey)
    }
  }, [ref])
}
