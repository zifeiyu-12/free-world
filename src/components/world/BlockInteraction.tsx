import { useRef, useCallback, useEffect } from "react";
import { useThree } from "@react-three/fiber";
import { Raycaster, Vector2, Vector3, InstancedMesh } from "three";
import { useGameStore } from "../../stores/gameStore";

export function BlockInteraction() {
  const { camera, scene } = useThree();
  const raycaster = useRef(new Raycaster());
  const lastClickTime = useRef(0);

  const selectedBlock = useGameStore((state) => state.selectedBlock);
  const addBlock = useGameStore((state) => state.addBlock);
  const removeBlock = useGameStore((state) => state.removeBlock);

  const interact = useCallback(
    (event: MouseEvent) => {
      const now = Date.now();
      if (now - lastClickTime.current < 200) return;
      lastClickTime.current = now;

      raycaster.current.setFromCamera(new Vector2(0, 0), camera);

      const meshes: InstancedMesh[] = [];
      scene.traverse((object) => {
        if ((object as InstancedMesh).isInstancedMesh) {
          meshes.push(object as InstancedMesh);
        }
      });

      const intersects = raycaster.current.intersectObjects(meshes, false);

      if (intersects.length > 0) {
        const hit = intersects[0];
        const point = hit.point;
        const normal = hit.face?.normal || new Vector3(0, 1, 0);

        const placePos = new Vector3();
        const removePos = new Vector3();

        if (event.button === 0) {
          placePos.copy(point).add(normal.multiplyScalar(0.5));
          const x = Math.floor(placePos.x);
          const y = Math.floor(placePos.y);
          const z = Math.floor(placePos.z);

          if (y >= 0 && y < 64) {
            addBlock(x, y, z, selectedBlock);
          }
        } else if (event.button === 2) {
          removePos.copy(point).sub(normal.multiplyScalar(0.5));
          const x = Math.floor(removePos.x);
          const y = Math.floor(removePos.y);
          const z = Math.floor(removePos.z);

          if (y >= 0) {
            removeBlock(x, y, z);
          }
        }
      }
    },
    [camera, scene, selectedBlock, addBlock, removeBlock],
  );

  useEffect(() => {
    const handleMouseDown = (e: MouseEvent) => {
      if (
        e.target === document.body ||
        e.target === document.querySelector("canvas")
      ) {
        interact(e);
      }
    };

    const handleContextMenu = (e: MouseEvent) => {
      e.preventDefault();
    };

    window.addEventListener("mousedown", handleMouseDown);
    window.addEventListener("contextmenu", handleContextMenu);

    return () => {
      window.removeEventListener("mousedown", handleMouseDown);
      window.removeEventListener("contextmenu", handleContextMenu);
    };
  }, [interact]);

  return null;
}
