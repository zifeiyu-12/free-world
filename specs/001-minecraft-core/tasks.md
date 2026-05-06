# Tasks: Minecraft Web Application

**Feature**: 001-minecraft-core
**Generated**: 2026-05-05
**Plan**: `specs/001-minecraft-core/plan.md`

## Implementation Strategy

This implementation follows an MVP-first approach with incremental delivery:

1. **Phase 1 (Setup)**: Project initialization and basic configuration
2. **Phase 2 (Foundational)**: Core 3D rendering infrastructure
3. **Phase 3 (US1 - 探索无限世界)**: World generation and player movement
4. **Phase 4 (US2 - 放置与移除方块)**: Block interaction system
5. **Phase 5 (US3 - 方块资源管理)**: Inventory and selection system
6. **Phase 6 (US4 - 方块属性与纹理)**: Visual differentiation
7. **Phase 7 (Polish)**: Performance optimization and responsive support

## Dependencies

```
Phase 1 (Setup)
    ↓
Phase 2 (Foundational) ← Required for all user stories
    ↓
┌─────────────┬─────────────┬─────────────┐
↓             ↓             ↓             ↓
Phase 3     Phase 4      Phase 5      Phase 6
(US1)        (US2)        (US3)        (US4)
    └─────────────┴─────────────┴─────────────┘
                    ↓
            Phase 7 (Polish)
```

## Phase 1: Setup

**Goal**: Initialize project with all dependencies and configuration

- [X] T001 Create package.json with dependencies in package.json
- [X] T002 Create tsconfig.json in tsconfig.json
- [X] T003 Create tsconfig.app.json in tsconfig.app.json
- [X] T004 Create tsconfig.node.json in tsconfig.node.json
- [X] T005 Create vite.config.ts in vite.config.ts
- [X] T006 Create index.html in index.html
- [X] T007 Create src/vite-env.d.ts in src/vite-env.d.ts
- [X] T008 Run npm install to install all dependencies

## Phase 2: Foundational

**Goal**: Set up core 3D rendering infrastructure and type definitions

- [X] T009 Create type definitions in src/types/index.ts
- [X] T010 Create Zustand game store in src/stores/gameStore.ts
- [X] T011 Create world generator utility in src/utils/worldGenerator.ts
- [X] T012 [P] Create Block component in src/components/world/Block.tsx
- [X] T013 Create Chunk component in src/components/world/Chunk.tsx

## Phase 3: User Story 1 - 探索无限世界 (P1)

**Story Goal**: 玩家可以自由探索生成的 3D 世界
**Independent Test**: 玩家启动游戏后出现在平坦地形上，能够 WASD + 鼠标移动探索

- [X] T014 [P] [US1] Create Terrain component in src/components/world/Terrain.tsx
- [X] T015 [P] [US1] Create FirstPersonControls component in src/components/player/FirstPersonControls.tsx
- [X] T016 [US1] Create Game container component in src/components/game/Game.tsx
- [X] T017 [US1] Create App.tsx with R3F Canvas setup in src/App.tsx
- [X] T018 [US1] Create main.tsx entry point in src/main.tsx
- [X] T019 [US1] Test: Run dev server and verify 3D world renders

## Phase 4: User Story 2 - 放置与移除方块 (P1)

**Story Goal**: 玩家可以放置和移除方块
**Independent Test**: 玩家点击左键放置方块，点击右键移除方块

- [X] T020 [US2] Create BlockInteraction component in src/components/world/BlockInteraction.tsx
- [X] T021 [US2] Create Crosshair UI component in src/components/ui/Crosshair.tsx
- [X] T022 [US2] Test: Verify block placement works with left click
- [X] T023 [US2] Test: Verify block removal works with right click

## Phase 5: User Story 3 - 方块资源管理 (P2)

**Story Goal**: 玩家可以管理方块库存
**Independent Test**: 玩家可以通过快捷栏选择不同方块类型

- [X] T024 [P] [US3] Create Hotbar UI component in src/components/ui/Hotbar.tsx
- [X] T025 [US3] Test: Verify hotbar displays all block types
- [X] T026 [US3] Test: Verify clicking hotbar selects block type
- [X] T027 [US3] Test: Verify number keys 1-4 switch selected block

## Phase 6: User Story 4 - 方块属性与纹理 (P2)

**Story Goal**: 不同方块类型有不同的视觉外观
**Independent Test**: 不同类型方块显示不同颜色

- [X] T028 [US4] Update BLOCK_COLORS in src/types/index.ts with all block types
- [X] T029 [US4] Test: Verify each block type renders with distinct color

## Phase 7: Polish & Cross-Cutting Concerns

**Goal**: Performance optimization and responsive support

- [X] T030 Optimize Chunk rendering with InstancedMesh in src/components/world/Chunk.tsx
- [X] T031 Add mobile touch controls for landscape mode
- [X] T032 Add viewport meta tag for mobile in index.html
- [X] T033 Test: Verify 60fps performance with Chrome DevTools
- [X] T034 Test: Verify mobile landscape mode works correctly

## Parallel Execution Examples

### Story 1 (探索无限世界) - Can run independently after Phase 2:
```bash
# Terminal 1: Run dev server
npm run dev

# Terminal 2: Edit and save files
# Changes auto-refresh in browser
```

### Stories 3-4 (方块属性) - Can run in parallel:
```bash
# Work on inventory UI and block colors simultaneously
# No shared files, independent testing
```

## Summary

| Phase | Description | Tasks |
|-------|-------------|-------|
| Phase 1 | Setup | 8 |
| Phase 2 | Foundational | 5 |
| Phase 3 | US1 - 探索无限世界 | 6 |
| Phase 4 | US2 - 放置与移除方块 | 4 |
| Phase 5 | US3 - 方块资源管理 | 4 |
| Phase 6 | US4 - 方块属性与纹理 | 2 |
| Phase 7 | Polish | 5 |
| **Total** | | **34** |

**MVP Scope**: Tasks T001-T023 (Phases 1-4) - Core game functionality
