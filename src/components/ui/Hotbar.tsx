import { useEffect } from 'react'
import { useGameStore } from '../../stores/gameStore'
import { BLOCK_COLORS, BlockType } from '../../types'

const BLOCK_TYPES: BlockType[] = ['grass', 'dirt', 'stone', 'wood']

export function Hotbar() {
  const selectedBlock = useGameStore(state => state.selectedBlock)
  const setSelectedBlock = useGameStore(state => state.setSelectedBlock)

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const num = parseInt(e.key)
      if (num >= 1 && num <= 4) {
        setSelectedBlock(BLOCK_TYPES[num - 1])
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [setSelectedBlock])

  return (
    <div style={{
      position: 'fixed',
      bottom: '20px',
      left: '50%',
      transform: 'translateX(-50%)',
      display: 'flex',
      gap: '8px',
      padding: '8px',
      backgroundColor: 'rgba(0, 0, 0, 0.5)',
      borderRadius: '8px',
      zIndex: 1000
    }}>
      {BLOCK_TYPES.map((type, index) => (
        <div
          key={type}
          onClick={() => setSelectedBlock(type)}
          style={{
            width: '50px',
            height: '50px',
            backgroundColor: BLOCK_COLORS[type],
            border: selectedBlock === type ? '3px solid white' : '3px solid transparent',
            borderRadius: '4px',
            cursor: 'pointer',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            color: 'white',
            fontSize: '14px',
            fontWeight: 'bold'
          }}
        >
          {index + 1}
        </div>
      ))}
    </div>
  )
}
