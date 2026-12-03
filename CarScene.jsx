import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { ContactShadows, Environment, Float, PresentationControls } from '@react-three/drei';
import * as THREE from 'three';

function Wheel({ position }) {
  const tire = useRef();
  return <group position={position} rotation={[0, 0, Math.PI / 2]}>
    <mesh ref={tire} castShadow receiveShadow>
      <cylinderGeometry args={[0.43, 0.43, 0.25, 40]} />
      <meshStandardMaterial color="#171817" roughness={0.88} />
    </mesh>
    <mesh position={[0, 0.132, 0]}>
      <cylinderGeometry args={[0.235, 0.235, 0.012, 32]} />
      <meshStandardMaterial color="#a9aaa5" metalness={0.82} roughness={0.32} />
    </mesh>
    <mesh position={[0, -0.132, 0]}>
      <cylinderGeometry args={[0.235, 0.235, 0.012, 32]} />
      <meshStandardMaterial color="#a9aaa5" metalness={0.82} roughness={0.32} />
    </mesh>
    <mesh position={[0, 0.14, 0]}>
      <cylinderGeometry args={[0.075, 0.075, 0.018, 24]} />
      <meshStandardMaterial color="#d62e24" metalness={0.55} roughness={0.3} />
    </mesh>
  </group>;
}

function Strut({ a, b }) {
  const start = new THREE.Vector3(...a), end = new THREE.Vector3(...b);
  const mid = start.clone().add(end).multiplyScalar(0.5);
  const direction = end.clone().sub(start);
  return <mesh position={mid.toArray()} quaternion={new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), direction.clone().normalize())}>
    <cylinderGeometry args={[0.018, 0.018, direction.length(), 8]} />
    <meshStandardMaterial color="#777a75" metalness={0.8} roughness={0.35} />
  </mesh>;
}

function RaceCar() {
  const car = useRef();
  useFrame((state, delta) => {
    if (car.current) {
      car.current.rotation.y = THREE.MathUtils.damp(car.current.rotation.y, (state.pointer.x * 0.2), 3, delta);
      car.current.rotation.x = THREE.MathUtils.damp(car.current.rotation.x, (-state.pointer.y * 0.08), 3, delta);
    }
  });
  const red = '#c92d24';
  return <group ref={car} rotation={[0.02, -0.35, 0]} scale={1.05}>
    {/* Central carbon-fibre survival cell */}
    <mesh position={[0, 0.43, 0]} castShadow>
      <boxGeometry args={[1.02, 0.32, 2.55]} />
      <meshStandardMaterial color="#222725" metalness={0.48} roughness={0.42} />
    </mesh>
    {/* Tapered nose and front chassis */}
    <mesh position={[0, 0.37, 1.65]} rotation={[Math.PI / 2 - 0.035, 0, 0]} castShadow>
      <coneGeometry args={[0.48, 1.45, 4]} />
      <meshStandardMaterial color={red} metalness={0.32} roughness={0.3} />
    </mesh>
    <mesh position={[0, 0.25, 2.31]}>
      <boxGeometry args={[0.13, 0.12, 0.62]} />
      <meshStandardMaterial color="#d9d5ca" metalness={0.35} roughness={0.3} />
    </mesh>
    {/* Engine cover and air intake */}
    <mesh position={[0, 0.77, -0.35]} rotation={[Math.PI / 2, 0, 0]} castShadow>
      <coneGeometry args={[0.49, 1.42, 5]} />
      <meshStandardMaterial color={red} metalness={0.3} roughness={0.32} />
    </mesh>
    <mesh position={[0, 0.95, -0.03]}>
      <torusGeometry args={[0.19, 0.055, 12, 28]} />
      <meshStandardMaterial color="#171a18" metalness={0.2} roughness={0.7} />
    </mesh>
    {/* Cockpit and halo */}
    <mesh position={[0, 0.62, 0.55]}>
      <sphereGeometry args={[0.34, 24, 16]} />
      <meshStandardMaterial color="#101614" metalness={0.65} roughness={0.16} />
    </mesh>
    <mesh position={[0, 0.83, 0.48]} rotation={[Math.PI / 2, 0, 0]}>
      <torusGeometry args={[0.34, 0.027, 10, 36, Math.PI]} />
      <meshStandardMaterial color="#b8b8b0" metalness={0.9} roughness={0.22} />
    </mesh>
    <mesh position={[0, 0.85, 0.81]}>
      <cylinderGeometry args={[0.025, 0.025, 0.36, 10]} />
      <meshStandardMaterial color="#b8b8b0" metalness={0.9} roughness={0.22} />
    </mesh>
    {/* Front and rear wings */}
    <mesh position={[0, 0.12, 2.45]} castShadow>
      <boxGeometry args={[2.18, 0.075, 0.42]} />
      <meshStandardMaterial color="#202522" metalness={0.5} roughness={0.34} />
    </mesh>
    <mesh position={[0, 0.31, 2.48]}>
      <boxGeometry args={[1.82, 0.055, 0.22]} />
      <meshStandardMaterial color={red} metalness={0.25} roughness={0.3} />
    </mesh>
    <mesh position={[0, 1.0, -1.55]} castShadow>
      <boxGeometry args={[1.9, 0.09, 0.36]} />
      <meshStandardMaterial color="#252a27" metalness={0.6} roughness={0.3} />
    </mesh>
    <mesh position={[0, 1.28, -1.56]}>
      <boxGeometry args={[1.72, 0.07, 0.24]} />
      <meshStandardMaterial color={red} metalness={0.35} roughness={0.3} />
    </mesh>
    <mesh position={[-0.82, 0.65, -1.55]}><boxGeometry args={[0.055, 0.82, 0.1]} /><meshStandardMaterial color="#292e2b" /></mesh>
    <mesh position={[0.82, 0.65, -1.55]}><boxGeometry args={[0.055, 0.82, 0.1]} /><meshStandardMaterial color="#292e2b" /></mesh>
    {/* Four wheels */}
    <Wheel position={[-0.88, 0.4, 1.38]} />
    <Wheel position={[0.88, 0.4, 1.38]} />
    <Wheel position={[-0.88, 0.4, -1.27]} />
    <Wheel position={[0.88, 0.4, -1.27]} />
    {/* Suspension links */}
    {[-1, 1].flatMap(side => [
      <Strut key={`f${side}`} a={[side * 0.53, 0.4, 1.3]} b={[side * 0.88, 0.4, 1.38]} />,
      <Strut key={`r${side}`} a={[side * 0.53, 0.4, -1.15]} b={[side * 0.88, 0.4, -1.27]} />
    ])}
    {/* Floor edge and sidepod accents */}
    <mesh position={[0, 0.16, -0.15]}><boxGeometry args={[1.8, 0.045, 2.1]} /><meshStandardMaterial color="#171b19" metalness={0.3} roughness={0.5} /></mesh>
    <mesh position={[-0.52, 0.36, -0.18]}><boxGeometry args={[0.1, 0.1, 0.72]} /><meshStandardMaterial color="#e2d9c8" /></mesh>
    <mesh position={[0.52, 0.36, -0.18]}><boxGeometry args={[0.1, 0.1, 0.72]} /><meshStandardMaterial color="#e2d9c8" /></mesh>
  </group>;
}

export default function CarScene() {
  return <div className="car-canvas" aria-label="Interactive three-dimensional conceptual Formula racing car. Drag to rotate.">
    <Canvas shadows dpr={[1, 1.6]} camera={{ position: [5.2, 3.1, 5.8], fov: 36 }} gl={{ antialias: true, alpha: true }}>
      <ambientLight intensity={1.15} />
      <directionalLight position={[4, 7, 5]} intensity={2.5} castShadow shadow-mapSize-width={1024} shadow-mapSize-height={1024} />
      <spotLight position={[-5, 4, -2]} intensity={1.4} angle={0.5} penumbra={0.7} />
      <Environment preset="city" />
      <Float speed={1.1} rotationIntensity={0.04} floatIntensity={0.12}>
        <PresentationControls global snap={{ mass: 2, tension: 160 }} rotation={[0, -0.2, 0]} polar={[-0.22, 0.22]} azimuth={[-0.7, 0.7]} config={{ mass: 2, tension: 180 }}>
          <RaceCar />
        </PresentationControls>
      </Float>
      <ContactShadows position={[0, -0.12, 0]} opacity={0.35} scale={8} blur={2.6} far={4} />
    </Canvas>
    <span className="scene-instruction"><span className="instruction-dot" /> DRAG TO INSPECT</span>
  </div>;
}
