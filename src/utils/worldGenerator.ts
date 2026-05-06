import { BlockType, CHUNK_SIZE } from '../types'

export interface BlockData {
  position: string
  type: BlockType
}

const FLAT_WORLD_HEIGHT = 0

export function generateChunk(_chunkX: number, _chunkZ: number): BlockData[] {
  const blocks: BlockData[] = []

  for (let lx = 0; lx < CHUNK_SIZE; lx++) {
    for (let lz = 0; lz < CHUNK_SIZE; lz++) {
      blocks.push({
        position: `${lx},${FLAT_WORLD_HEIGHT},${lz}`,
        type: 'grass' as BlockType
      })
    }
  }

  return blocks
}

export function getChunkKey(chunkX: number, chunkZ: number): string {
  return `${chunkX},${chunkZ}`
}
