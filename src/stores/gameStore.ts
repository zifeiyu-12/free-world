import { create } from "zustand";
import { BlockType } from "../types";

const WORLD_SIZE = 50;

interface BlockData {
  x: number;
  y: number;
  z: number;
  type: BlockType;
}

interface GameState {
  blocks: Map<string, BlockData>;
  selectedBlock: BlockType;
  hoveredBlock: { x: number; y: number; z: number } | null;
  controlMode: "creative" | "survival";

  setSelectedBlock: (type: BlockType) => void;
  setHoveredBlock: (block: { x: number; y: number; z: number } | null) => void;
  setControlMode: (mode: "creative" | "survival") => void;
  toggleControlMode: () => void;
  addBlock: (x: number, y: number, z: number, type: BlockType) => void;
  removeBlock: (x: number, y: number, z: number) => void;
  getBlock: (x: number, y: number, z: number) => BlockType | null;
}

const getBlockKey = (x: number, y: number, z: number) => `${x},${y},${z}`;

const initialBlocks = new Map<string, BlockData>();
for (let x = 0; x < WORLD_SIZE; x++) {
  for (let z = 0; z < WORLD_SIZE; z++) {
    initialBlocks.set(getBlockKey(x, 0, z), { x, y: 0, z, type: "grass" });
  }
}

export const useGameStore = create<GameState>((set, get) => ({
  blocks: initialBlocks,
  selectedBlock: "grass",
  hoveredBlock: null,
  controlMode: "creative",

  setSelectedBlock: (type: BlockType) => {
    set({ selectedBlock: type });
  },

  setHoveredBlock: (block) => {
    set({ hoveredBlock: block });
  },

  setControlMode: (mode) => {
    set({ controlMode: mode });
  },

  toggleControlMode: () => {
    set((state) => ({
      controlMode: state.controlMode === "creative" ? "survival" : "creative",
    }));
  },

  addBlock: (x, y, z, type) => {
    if (type === "air") return;
    const key = getBlockKey(x, y, z);

    set((state) => {
      if (state.blocks.has(key)) return state;
      const newBlocks = new Map(state.blocks);
      newBlocks.set(key, { x, y, z, type });
      return { blocks: newBlocks };
    });
  },

  removeBlock: (x, y, z) => {
    const key = getBlockKey(x, y, z);

    set((state) => {
      if (!state.blocks.has(key)) return state;
      const newBlocks = new Map(state.blocks);
      newBlocks.delete(key);
      return { blocks: newBlocks };
    });
  },

  getBlock: (x, y, z) => {
    if (x < 0 || x >= WORLD_SIZE || z < 0 || z >= WORLD_SIZE) return null;
    const { blocks } = get();
    const key = getBlockKey(x, y, z);
    return blocks.get(key)?.type ?? null;
  },
}));
