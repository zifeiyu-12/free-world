# Implementation Plan: Minecraft Web Application

**Branch**: `001-minecraft-core` | **Date**: 2026-05-05 | **Spec**: `specs/001-minecraft-core/spec.md`

**Input**: 使用threejs和r3f实现自由世界搭建和用户控制，确保用户交互保持在60fps，还有能够兼容电脑和手机横屏

## Summary

使用 React Three Fiber (R3F) 构建 Minecraft 风格 Web 应用，实现无限地形生成、玩家自由移动、方块放置/移除、库存管理。性能目标 60fps，支持桌面端和移动端横屏。

## Technical Context

**Language/Version**: TypeScript 5.x  
**Primary Dependencies**: React 18+, @react-three/fiber, @react-three/drei, three.js, zustand  
**Build Tool**: Vite  
**Target Platform**: Web (Desktop + Mobile Landscape)  
**Project Type**: Interactive 3D Web Game  
**Performance Goals**: 60fps, <500ms chunk load  
**Constraints**: WebGL only, 无服务端存储

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

| 原则 | 状态 | 备注 |
|------|------|------|
| Functional Minimalism | ✅ | MVP 只包含核心功能 |
| Performance-First | ✅ | 60fps 目标，chunk LOD |
| Component Modularity | ✅ | 模块化架构 |
| Web-First | ✅ | 桌面优先，移动横屏 |
| Progressive Enhancement | ✅ | 基础体验优先 |

## Project Structure

### Source Code (repository root)

```text
src/
├── components/
│   ├── world/
│   │   ├── Chunk.tsx        # 区块渲染组件
│   │   ├── Block.tsx        # 方块组件
│   │   └── Terrain.tsx      # 地形生成器
│   ├── player/
│   │   ├── Player.tsx       # 玩家控制器
│   │   └── FirstPersonControls.tsx
│   ├── ui/
│   │   ├── Inventory.tsx    # 库存 UI
│   │   ├── Crosshair.tsx    # 准星
│   │   └── Hotbar.tsx       # 快捷栏
│   └── game/
│       └── Game.tsx         # 游戏主容器
├── hooks/
│   ├── useWorld.ts          # 世界状态管理
│   ├── usePlayer.ts         # 玩家状态
│   └── useInventory.ts      # 库存管理
├── stores/
│   └── gameStore.ts         # Zustand 全局状态
├── utils/
│   ├── worldGenerator.ts    # 地形生成算法
│   └── chunkManager.ts      # 区块管理
├── types/
│   └── index.ts             # 类型定义
├── App.tsx
└── main.tsx
```

## Implementation Phases

### Phase 0: Research

No additional research required. The technical stack (React + R3F + Three.js + Zustand) is well-established and documented.

### Phase 1: Design

#### Data Model

**Entities:**

- **Player**: position (Vector3), rotation (Vector3), velocity (Vector3), isGrounded (boolean)
- **World**: chunks (Map<string, Chunk>), seed (number)
- **Block**: position (Vector3), type (BlockType)
- **Chunk**: x, z (number), blocks (Map<string, BlockType>)
- **Inventory**: items (Map<BlockType, number>), selectedBlock (BlockType)

**Block Types:** grass, dirt, stone, wood, air

**Constants:**
- CHUNK_SIZE = 16
- CHUNK_HEIGHT = 64
- RENDER_DISTANCE = 3

#### Contracts

No external contracts required. This is a standalone web application.

#### Quickstart

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

## Complexity Tracking

> No complexity violations for MVP phase.

## Verification

1. 运行 `npm run dev` 启动开发服务器
2. 浏览器访问 localhost，确认场景渲染
3. 测试 WASD 移动和鼠标视角
4. 测试方块放置/移除
5. 使用 Chrome DevTools Performance 面板验证 60fps
6. 移动端横屏测试触控操作
