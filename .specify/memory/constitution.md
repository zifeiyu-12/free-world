# Minecraft Web Constitution

## Core Principles

### I. Functional Minimalism
核心功能优先：最小可行产品只包含方块放置/移除、基础移动和简单世界生成；每个功能必须有明确的用户价值，无价值功能不实现。

### II. Performance-First Rendering
渲染性能优先：目标帧率 60fps；chunk 加载采用 LOD 策略；避免每帧创建新对象，复用几何体和材质。

### III. Component Modularity
组件模块化：世界渲染、玩家控制、方块系统必须是独立模块；模块必须有清晰的接口定义，支持独立测试；禁止模块间直接依赖实现细节。

### IV. Web-First Compatibility
Web 优先兼容：所有功能必须在主流浏览器工作；移动端触控作为扩展能力；优先使用 WebGL 能力，降级方案不优先考虑。

### V. Progressive Enhancement
渐进增强：新功能先实现核心路径；复杂效果作为性能允许的可选项；保持基础体验在低配设备可用。

## Technology Stack

**Core**: React 18+, React Three Fiber (R3F), Three.js  
**Build Tool**: Vite  
**Language**: TypeScript  
**State Management**: Zustand (轻量级)  
**Testing**: Vitest (单元测试), Playwright (E2E)  

## Development Workflow

**Git Flow**: Feature branch workflow  
**命名规范**: `###-feature-name` (feature 分支)  
**代码规范**: ESLint + Prettier  
**提交规范**: Conventional Commits  

## Governance

本宪法优先于其他开发实践；任何修改需经文档记录和 PR review 确认复杂度合理；使用 quickstart.md 作为运行时开发指南。

**Version**: 1.0.0 | **Ratified**: 2026-05-05 | **Last Amended**: 2026-05-05
