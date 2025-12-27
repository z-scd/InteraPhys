import React, { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

const ParticleSystem = ({
  state,
  temperature,
  volume,
  isPaused,
  stateInfo,
}) => {
  const count = 200;
  const meshRef = useRef();
  const velocities = useRef([]);

  useMemo(() => {
    velocities.current = [];
    for (let i = 0; i < count; i++) {
      // eslint-disable-next-line react-hooks/purity
      const vx = (Math.random() - 0.5) * stateInfo.speed;
      // eslint-disable-next-line react-hooks/purity
      const vy = (Math.random() - 0.5) * stateInfo.speed;
      // eslint-disable-next-line react-hooks/purity
      const vz = (Math.random() - 0.5) * stateInfo.speed;

      velocities.current.push(new THREE.Vector3(vx, vy, vz));
    }
  }, [count, stateInfo.speed]);

  const dummy = useMemo(() => new THREE.Object3D(), []);
  const bounds = volume / 2;

  useFrame(() => {
    if (isPaused) return;

    for (let i = 0; i < count; i++) {
      meshRef.current.getMatrixAt(i, dummy.matrix);
      dummy.matrix.decompose(dummy.position, dummy.quaternion, dummy.scale);

      if (state === "solid") {
        const gridSize = Math.cbrt(count);
        const spacing = stateInfo.spacing;
        const x = ((i % gridSize) - gridSize / 2) * spacing;
        const y =
          ((Math.floor(i / gridSize) % gridSize) - gridSize / 2) * spacing;
        const z =
          (Math.floor(i / (gridSize * gridSize)) - gridSize / 2) * spacing;

        // eslint-disable-next-line react-hooks/immutability
        dummy.position.x = x + Math.sin(Date.now() * 0.001 + i) * 0.05;
        dummy.position.y = y + Math.cos(Date.now() * 0.001 + i) * 0.05;
        dummy.position.z = z + Math.sin(Date.now() * 0.001 + i * 0.5) * 0.05;
      } else {
        const vel = velocities.current[i];
        const tempFactor = temperature / 300;

        dummy.position.x += vel.x * tempFactor;
        dummy.position.y += vel.y * tempFactor;
        dummy.position.z += vel.z * tempFactor;

        if (Math.abs(dummy.position.x) > bounds) {
          vel.x *= -1;
          dummy.position.x = Math.sign(dummy.position.x) * bounds;
        }
        if (Math.abs(dummy.position.y) > bounds) {
          vel.y *= -1;
          dummy.position.y = Math.sign(dummy.position.y) * bounds;
        }
        if (Math.abs(dummy.position.z) > bounds) {
          vel.z *= -1;
          dummy.position.z = Math.sign(dummy.position.z) * bounds;
        }
      }

      dummy.updateMatrix();
      meshRef.current.setMatrixAt(i, dummy.matrix);
    }
    meshRef.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={meshRef} args={[null, null, count]}>
      <sphereGeometry args={[0.15, 16, 16]} />
      <meshPhongMaterial
        color={stateInfo.color}
        emissive={state === "plasma" ? stateInfo.color : "#000000"}
        emissiveIntensity={state === "plasma" ? 0.5 : 0}
      />
    </instancedMesh>
  );
};

export default ParticleSystem;
