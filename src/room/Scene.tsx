import { useFrame } from '@react-three/fiber'
import { useRef } from 'react'
import { CameraRig } from './CameraRig'
import { BedArea } from './scene/Bed'
import { DeskArea } from './scene/Desk'
import { DoorArea } from './scene/Door'
import { Markers } from './scene/Hotspot'
import { JourneyWall } from './scene/JourneyWall'
import { EnvDriver, Lights } from './scene/Lights'
import { Outside } from './scene/Outside'
import { Shell, WindowUnit } from './scene/Shell'
import { room } from './store'

function ReadySignal() {
  const frames = useRef(0)
  useFrame(() => {
    // wait a couple of frames so shaders are compiled before the loader fades
    if (frames.current < 3 && ++frames.current === 3) room.set({ ready: true })
  })
  return null
}

export function Scene({ lite }: { lite: boolean }) {
  return (
    <>
      <EnvDriver />
      <CameraRig />
      <Lights lite={lite} />
      <Outside />
      <Shell />
      <WindowUnit />
      <BedArea />
      <JourneyWall />
      <DeskArea />
      <DoorArea />
      <Markers />
      <ReadySignal />
    </>
  )
}
