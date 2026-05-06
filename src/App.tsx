import { Canvas } from '@react-three/fiber'
import { Game } from './components/game/Game'
import { Crosshair } from './components/ui/Crosshair'
import { Hotbar } from './components/ui/Hotbar'
import { ControlModeIndicator } from './components/ui/ControlModeIndicator'
import { HelpPanel } from './components/ui/HelpPanel'

function App() {
  return (
    <div style={{ width: '100vw', height: '100vh', overflow: 'hidden' }}>
      <Canvas
        shadows
        camera={{ fov: 75, near: 0.1, far: 2000 }}
        style={{ background: '#87CEEB' }}
      >
        <Game />
      </Canvas>
      <Crosshair />
      <Hotbar />
      <ControlModeIndicator />
      <HelpPanel />
    </div>
  )
}

export default App
