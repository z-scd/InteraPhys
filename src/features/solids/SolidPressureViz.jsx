import React from "react";
import { Html } from "@react-three/drei";
import * as THREE from "three";

const SolidPressureViz = ({ force, area, colorIntensity }) => {
  const surfaceSize = Math.sqrt(area);

  return (
    <group>
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[surfaceSize * 10, 0.2, surfaceSize * 10]} />
        <meshStandardMaterial
          color={new THREE.Color(colorIntensity, 0.2, 1 - colorIntensity)}
          emissive={new THREE.Color(colorIntensity * 0.5, 0, 0)}
        />
      </mesh>

      <mesh position={[0, 2, 0]}>
        <cylinderGeometry args={[0.2, 0.2, 3, 16]} />
        <meshStandardMaterial color="#888888" />
      </mesh>

      <mesh position={[0, 3.7, 0]}>
        <coneGeometry args={[0.3, 0.6, 16]} />
        <meshStandardMaterial color="#ff4444" />
      </mesh>

      <Html position={[0, 4.5, 0]}>
        <div className="bg-black bg-opacity-70 text-white px-3 py-1 rounded text-sm whitespace-nowrap">
          {force} N
        </div>
      </Html>
    </group>
  );
};

export default SolidPressureViz;
