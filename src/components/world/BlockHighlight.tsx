import { useRef, useEffect } from 'react'
import { useThree } from '@react-three/fiber'
import { Raycaster, Vector2, Vector3, Mesh, InstancedMesh } from 'three'
import { useGameStore } from '../../stores/gameStore'

export function BlockHighlight() {
  const { camera, scene } = useThree()
  const raycaster = useRef(new Raycaster())
  const highlightRef = useRef<Mesh>(null)

  const setHoveredBlock = useGameStore(state => state.setHoveredBlock)

  useEffect(() => {
    const handleMouseMove = () => {
      // 从屏幕中心（准星位置）发射射线
      raycaster.current.setFromCamera(new Vector2(0, 0), camera)

      const meshes: InstancedMesh[] = []
      scene.traverse((object) => {
        if ((object as InstancedMesh).isInstancedMesh) {
          meshes.push(object as InstancedMesh)
        }
      })

      const intersects = raycaster.current.intersectObjects(meshes, false)

      if (intersects.length > 0) {
        const hit = intersects[0]
        const point = hit.point
        const normal = hit.face?.normal || new Vector3(0, 1, 0)

        // 交点是方块表面，沿着法线方向向内偏移，得到方块坐标
        const blockPos = point.clone().sub(normal.clone().multiplyScalar(0.5))
        const x = Math.floor(blockPos.x)
        const y = Math.floor(blockPos.y)
        const z = Math.floor(blockPos.z)

        setHoveredBlock({ x, y, z })

        if (highlightRef.current) {
          highlightRef.current.position.set(x + 0.5, y + 0.5, z + 0.5)
          highlightRef.current.visible = true
        }
      } else {
        setHoveredBlock(null)
        if (highlightRef.current) {
          highlightRef.current.visible = false
        }
      }
    }

    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [camera, scene, setHoveredBlock])

  return (
    <mesh ref={highlightRef} visible={false}>
      <boxGeometry args={[1.02, 1.02, 1.02]} />
      <meshBasicMaterial color="white" wireframe transparent opacity={0.8} />
    </mesh>
  )
}
