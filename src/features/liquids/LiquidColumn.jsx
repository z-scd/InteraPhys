import React from "react";
import { Html } from "@react-three/drei";
import * as THREE from "three";

const LiquidColumn = ({ depth, density, pressure }) => {
  const probeY = 5 - depth;
  const liquidColor =
    density === 13600
      ? "#c0c0c0"
      : density === 1030
      ? "#0077be"
      : density === 800
      ? "#ffd700"
      : "#1e90ff";

  return (
    <group>
      <mesh position={[0, 2.5, 0]}>
        <cylinderGeometry args={[2, 2, 10, 32]} />
        <meshPhongMaterial
          color={liquidColor}
          transparent
          opacity={0.6}
          side={THREE.DoubleSide}
        />
      </mesh>

      <lineSegments position={[0, 2.5, 0]}>
        <edgesGeometry args={[new THREE.CylinderGeometry(2, 2, 10, 32)]} />
        <lineBasicMaterial color="#ffffff" transparent opacity={0.4} />
      </lineSegments>

      <mesh position={[0, probeY, 0]}>
        <sphereGeometry args={[0.3, 16, 16]} />
        <meshStandardMaterial
          color="#ff0000"
          emissive="#ff0000"
          emissiveIntensity={0.5}
        />
      </mesh>

      <Html position={[2.5, probeY, 0]}>
        <div className="bg-black bg-opacity-80 text-white px-3 py-2 rounded text-sm whitespace-nowrap">
          <div>গভীরতা: {depth.toFixed(1)} m</div>
          <div>চাপ: {pressure.toFixed(0)} Pa</div>
        </div>
      </Html>
    </group>
  );
};

export default LiquidColumn;
