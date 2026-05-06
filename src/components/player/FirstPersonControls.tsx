import { useRef, useEffect } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { PointerLockControls } from "@react-three/drei";
import { Vector3 } from "three";
import { useGameStore } from "../../stores/gameStore";

const MOVE_SPEED = 10;
const JUMP_FORCE = 8;
const GRAVITY = 20;
const GROUND_Y = 3;

export function FirstPersonControls() {
  const { camera, gl } = useThree();
  const velocity = useRef(new Vector3(0, 0, 0));
  const keys = useRef<{ [key: string]: boolean }>({});
  const isGrounded = useRef(true);

  const controlMode = useGameStore((state) => state.controlMode);
  const toggleControlMode = useGameStore((state) => state.toggleControlMode);
  const prevModeRef = useRef(controlMode);

  useEffect(() => {
    if (prevModeRef.current !== "survival" && controlMode === "survival") {
      isGrounded.current = camera.position.y <= GROUND_Y;
      velocity.current.y = 0;
    }
    prevModeRef.current = controlMode;
  }, [controlMode, camera]);

  useEffect(() => {
    camera.position.set(25, 5, 25);
    isGrounded.current = false;

    const handleKeyDown = (e: KeyboardEvent) => {
      keys.current[e.code] = true;

      if (e.code === "Tab") {
        e.preventDefault();
        toggleControlMode();
      }
    };

    const handleKeyUp = (e: KeyboardEvent) => {
      keys.current[e.code] = false;
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("keyup", handleKeyUp);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("keyup", handleKeyUp);
    };
  }, [camera, toggleControlMode]);

  useFrame((_, delta) => {
    const direction = new Vector3();

    const forward = new Vector3(0, 0, -1);
    forward.applyQuaternion(camera.quaternion);
    forward.y = 0;
    forward.normalize();

    const right = new Vector3(1, 0, 0);
    right.applyQuaternion(camera.quaternion);
    right.y = 0;
    right.normalize();

    if (keys.current["KeyW"] || keys.current["ArrowUp"]) {
      direction.add(forward);
    }
    if (keys.current["KeyS"] || keys.current["ArrowDown"]) {
      direction.sub(forward);
    }
    if (keys.current["KeyA"] || keys.current["ArrowLeft"]) {
      direction.sub(right);
    }
    if (keys.current["KeyD"] || keys.current["ArrowRight"]) {
      direction.add(right);
    }

    if (controlMode === "creative") {
      const up = new Vector3(0, 1, 0);

      if (keys.current["Space"]) {
        direction.add(up);
      }
      if (keys.current["ShiftLeft"] || keys.current["ShiftRight"]) {
        direction.sub(up);
      }

      if (direction.length() > 0) {
        direction.normalize();
        velocity.current.lerp(direction.multiplyScalar(MOVE_SPEED), 0.1);
      } else {
        velocity.current.lerp(new Vector3(0, 0, 0), 0.1);
      }
    } else {
      if (direction.length() > 0) {
        direction.normalize();
        velocity.current.x = direction.x * MOVE_SPEED;
        velocity.current.z = direction.z * MOVE_SPEED;
      } else {
        velocity.current.x = 0;
        velocity.current.z = 0;
      }

      if (camera.position.y > GROUND_Y) {
        velocity.current.y -= GRAVITY * delta;
      } else {
        velocity.current.y = 0;
        isGrounded.current = true;
      }

      if (keys.current["Space"] && isGrounded.current) {
        velocity.current.y = JUMP_FORCE;
        isGrounded.current = false;
      }

      if (camera.position.y <= GROUND_Y) {
        camera.position.y = GROUND_Y;
      }
    }

    camera.position.add(velocity.current.clone().multiplyScalar(delta));
  });

  return <PointerLockControls args={[camera, gl.domElement]} />;
}
