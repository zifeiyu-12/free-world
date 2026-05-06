import { Vector3 } from 'three'

export type BlockType = 'grass' | 'dirt' | 'stone' | 'wood' | 'air'

export interface BlockPosition {
  x: number
  y: number
  z: number
}

export interface ChunkData {
  x: number
  z: number
  blocks: Map<string, BlockType>
}

export interface PlayerState {
  position: Vector3
  rotation: { x: number; y: number }
  velocity: Vector3
  isGrounded: boolean
}

export interface InventoryItem {
  type: BlockType
  count: number
}

export const CHUNK_SIZE = 16
export const CHUNK_HEIGHT = 64
export const RENDER_DISTANCE = 3

export const BLOCK_COLORS: Record<BlockType, string> = {
  grass: '#4a9c2d',
  dirt: '#8b5a2b',
  stone: '#808080',
  wood: '#8b4513',
  air: '#000000'
}

// 方块属性：破坏时间（毫秒）
export const BLOCK_PROPERTIES: Record<BlockType, { destroyTime: number; hardness: number }> = {
  grass: { destroyTime: 500, hardness: 0.5 },
  dirt: { destroyTime: 800, hardness: 0.8 },
  stone: { destroyTime: 2000, hardness: 2.0 },
  wood: { destroyTime: 1500, hardness: 1.5 },
  air: { destroyTime: 0, hardness: 0 }
}
