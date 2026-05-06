import { useGameStore } from '../../stores/gameStore'

export function HelpPanel() {
  const controlMode = useGameStore((state) => state.controlMode)

  return (
    <div style={{
      position: 'fixed',
      top: '20px',
      left: '20px',
      color: 'white',
      fontSize: '14px',
      fontFamily: 'monospace',
      backgroundColor: 'rgba(0, 0, 0, 0.5)',
      padding: '10px',
      borderRadius: '4px',
      zIndex: 1000,
      marginTop: '60px'
    }}>
      <div>Click - Lock & Look</div>
      <div>WASD - Move</div>
      {controlMode === 'creative' ? (
        <>
          <div>Space - Fly Up</div>
          <div>Shift - Fly Down</div>
        </>
      ) : (
        <>
          <div>Space - Jump</div>
          <div>Shift - Crouch</div>
        </>
      )}
      <div>ESC - Unlock</div>
      <div>Left Click - Place Block</div>
      <div>Right Click - Remove Block</div>
      <div>1-4 - Select Block</div>
      <div>Tab - Switch Mode</div>
    </div>
  )
}
