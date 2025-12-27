import React, { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

const HeroParticles = () => {
  const count = 1000;
  const meshRef = useRef();

  const particles = useMemo(() => {
    const temp = [];
    for (let i = 0; i < count; i++) {
      // eslint-disable-next-line react-hooks/purity
      const t = Math.random() * 100;
      // eslint-disable-next-line react-hooks/purity
      const factor = 20 + Math.random() * 100;
      // eslint-disable-next-line react-hooks/purity
      const speed = 0.001 + Math.random() / 200;
      // eslint-disable-next-line react-hooks/purity
      const x = Math.random() * 40 - 20;
      // eslint-disable-next-line react-hooks/purity
      const y = Math.random() * 40 - 20;
      // eslint-disable-next-line react-hooks/purity
      const z = Math.random() * 40 - 20;
      temp.push({ t, factor, speed, x, y, z, mx: 0, my: 0 });
    }
    return temp;
  }, [count]);

  const dummy = useMemo(() => new THREE.Object3D(), []);

  useFrame(() => {
    particles.forEach((particle, i) => {
      let { t, factor, speed, x, y, z } = particle;
      t = particle.t += speed / 2;
      const s = Math.cos(t);

      dummy.position.set(
        x + Math.cos((t / 10) * factor) + (Math.sin(t * 1) * factor) / 10,
        y + Math.sin((t / 10) * factor) + (Math.cos(t * 2) * factor) / 10,
        z + Math.cos((t / 10) * factor) + (Math.sin(t * 3) * factor) / 10
      );
      dummy.scale.set(s, s, s);
      dummy.rotation.set(s * 5, s * 5, s * 5);
      dummy.updateMatrix();
      meshRef.current.setMatrixAt(i, dummy.matrix);
    });
    meshRef.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={meshRef} args={[null, null, count]}>
      <sphereGeometry args={[0.1, 8, 8]} />
      <meshPhongMaterial color="#4299e1" transparent opacity={0.6} />
    </instancedMesh>
  );
};

export default HeroParticles;
