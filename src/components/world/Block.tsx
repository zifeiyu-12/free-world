import { useRef } from 'react'
import { Mesh } from 'three'
import { BLOCK_COLORS, BlockType } from '../../types'

interface BlockProps {
  position: [number, number, number]
  type: BlockType
}

export function Block({ position, type }: BlockProps) {
  const meshRef = useRef<Mesh>(null)

  return (
    <mesh ref={meshRef} position={position} castShadow receiveShadow>
      <boxGeometry args={[1, 1, 1]} />
      <meshStandardMaterial color={BLOCK_COLORS[type]} />
    </mesh>
  )
}
