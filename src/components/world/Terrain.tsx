import { useMemo, useRef, useEffect, useCallback, useState } from "react";
import {
  InstancedMesh,
  Object3D,
  Color,
  BoxGeometry,
} from "three";
import { ThreeEvent } from "@react-three/fiber";
import { BLOCK_COLORS, BLOCK_PROPERTIES } from "../../types";
import { useGameStore } from "../../stores/gameStore";

const WORLD_SIZE = 50;

export function Terrain() {
  const meshRef = useRef<InstancedMesh>(null);
  const wireRef = useRef<InstancedMesh>(null);
  const dummy = useMemo(() => new Object3D(), []);

  const [breakingBlock, setBreakingBlock] = useState<{
    x: number;
    y: number;
    z: number;
    progress: number;
  } | null>(null);
  const breakTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const animationFrameRef = useRef<number | null>(null);
  const breakStartTimeRef = useRef<number>(0);

  const blocks = useGameStore((state) => state.blocks);
  const addBlock = useGameStore((state) => state.addBlock);
  const removeBlock = useGameStore((state) => state.removeBlock);

  const blockList = useMemo(() => {
    return Array.from(blocks.values());
  }, [blocks]);

  const boxGeometry = useMemo(() => new BoxGeometry(1, 1, 1), []);

  // 动态计算 InstancedMesh 容量
  const capacity = useMemo(
    () => Math.max(blockList.length + 100, 100),
    [blockList.length],
  );

  useEffect(() => {
    if (!meshRef.current || !wireRef.current) return;

    const mesh = meshRef.current;
    const wire = wireRef.current;

    blockList.forEach((block, index) => {
      const color = new Color(BLOCK_COLORS[block.type]);
      // 边框颜色比方块稍深
      const wireColor = color.clone().multiplyScalar(2);

      dummy.position.set(block.x + 0.5, block.y + 0.5, block.z + 0.5);
      dummy.updateMatrix();
      mesh.setMatrixAt(index, dummy.matrix);
      wire.setMatrixAt(index, dummy.matrix);
      mesh.setColorAt(index, color);
      wire.setColorAt(index, wireColor);
    });

    mesh.instanceMatrix.needsUpdate = true;
    wire.instanceMatrix.needsUpdate = true;
    if (mesh.instanceColor) {
      mesh.instanceColor.needsUpdate = true;
    }
    mesh.count = blockList.length;
    wire.count = blockList.length;
  }, [blockList, dummy]);

  // 开始破坏方块
  const startBreaking = useCallback(
    (x: number, y: number, z: number, destroyTime: number) => {
      if (y === 0) return; // 不能破坏地面

      breakStartTimeRef.current = Date.now();

      const updateProgress = () => {
        const elapsed = Date.now() - breakStartTimeRef.current;
        const progress = Math.min(elapsed / destroyTime, 1);

        setBreakingBlock({ x, y, z, progress });

        if (progress < 1) {
          animationFrameRef.current = requestAnimationFrame(updateProgress);
        } else {
          // 破坏完成
          removeBlock(x, y, z);
          setBreakingBlock(null);
        }
      };

      animationFrameRef.current = requestAnimationFrame(updateProgress);
    },
    [removeBlock],
  );

  // 停止破坏
  const stopBreaking = useCallback(() => {
    if (breakTimeoutRef.current) {
      clearTimeout(breakTimeoutRef.current);
      breakTimeoutRef.current = null;
    }
    if (animationFrameRef.current) {
      cancelAnimationFrame(animationFrameRef.current);
      animationFrameRef.current = null;
    }
    setBreakingBlock(null);
  }, []);

  // 左键放置方块
  const handleClick = useCallback(
    (e: ThreeEvent<MouseEvent>) => {
      e.stopPropagation();

      const { point, face, instanceId } = e;
      if (!face) return;

      // 使用 instanceId 获取被点击方块的实际位置
      let targetX: number, targetY: number, targetZ: number;

      if (instanceId !== undefined && blockList[instanceId]) {
        const clickedBlock = blockList[instanceId];
        targetX = clickedBlock.x;
        targetY = clickedBlock.y;
        targetZ = clickedBlock.z;
      } else {
        targetX = Math.floor(point.x);
        targetY = Math.floor(point.y);
        targetZ = Math.floor(point.z);
      }

      const normal = face.normal;
      const placeX = targetX + Math.round(normal.x);
      const placeY = targetY + Math.round(normal.y);
      const placeZ = targetZ + Math.round(normal.z);

      const selectedBlock = useGameStore.getState().selectedBlock;
      const existingBlock = useGameStore
        .getState()
        .getBlock(placeX, placeY, placeZ);

      if (existingBlock) {
        return;
      }

      if (
        placeX >= 0 &&
        placeX < WORLD_SIZE &&
        placeZ >= 0 &&
        placeZ < WORLD_SIZE &&
        placeY >= 0
      ) {
        addBlock(placeX, placeY, placeZ, selectedBlock);
      }
    },
    [addBlock, blockList],
  );

  // 右键/长按移除方块
  const handlePointerDown = useCallback(
    (e: ThreeEvent<PointerEvent>) => {
      e.stopPropagation();

      const { point, face, instanceId } = e;
      if (!face || instanceId === undefined) return;

      let targetX: number, targetY: number, targetZ: number;

      if (instanceId !== undefined && blockList[instanceId]) {
        const clickedBlock = blockList[instanceId];
        targetX = clickedBlock.x;
        targetY = clickedBlock.y;
        targetZ = clickedBlock.z;
      } else {
        targetX = Math.floor(point.x);
        targetY = Math.floor(point.y);
        targetZ = Math.floor(point.z);
      }

      // 获取方块类型和破坏时间
      const blockType = blockList[instanceId]?.type || "grass";
      const destroyTime = BLOCK_PROPERTIES[blockType].destroyTime;

      // 开始长按破坏
      startBreaking(targetX, targetY, targetZ, destroyTime);
    },
    [blockList, startBreaking],
  );

  const handlePointerUp = useCallback(() => {
    stopBreaking();
  }, [stopBreaking]);

  return (
    <group>
      <instancedMesh
        ref={meshRef}
        args={[boxGeometry, undefined, capacity]}
        onClick={handleClick}
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
      >
        <meshBasicMaterial />
      </instancedMesh>
      <instancedMesh ref={wireRef} args={[boxGeometry, undefined, capacity]}>
        <meshBasicMaterial wireframe />
      </instancedMesh>

      {/* 破坏进度指示器 */}
      {breakingBlock && (
        <mesh
          position={[
            breakingBlock.x + 0.5,
            breakingBlock.y + 0.5,
            breakingBlock.z + 0.5,
          ]}
        >
          <boxGeometry args={[1.05, 1.05, 1.05]} />
          <meshBasicMaterial
            color={`hsl(${breakingBlock.progress * 120}, 100%, 50%)`}
            transparent
            opacity={0.5 * breakingBlock.progress}
            wireframe
          />
        </mesh>
      )}
    </group>
  );
}
