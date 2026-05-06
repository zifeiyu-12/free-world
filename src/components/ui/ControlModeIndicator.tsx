import { useGameStore } from '../../stores/gameStore'

export function ControlModeIndicator() {
  const controlMode = useGameStore((state) => state.controlMode)

  return (
    <div
      style={{
        position: 'fixed',
        top: '20px',
        left: '20px',
        padding: '8px 16px',
        backgroundColor: 'rgba(0, 0, 0, 0.6)',
        color: 'white',
        fontFamily: 'monospace',
        fontSize: '14px',
        borderRadius: '4px',
        zIndex: 1000,
        pointerEvents: 'none',
      }}
    >
      模式: {controlMode === 'creative' ? '创造' : '生存'}
      <span style={{ marginLeft: '10px', opacity: 0.7, fontSize: '12px' }}>
        Tab 切换
      </span>
    </div>
  )
}
