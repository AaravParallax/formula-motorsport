
import React, { useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import {
  ContactShadows,
  Environment,
  PresentationControls,
  RoundedBox
} from '@react-three/drei';
import * as THREE from 'three';

const RED = '#d52b25';
const CARBON = '#111615';
const METAL = '#aeb7b4';

function Mat({ color = CARBON, metalness = 0.45, roughness = 0.28, xray = false }) {
  return (
    <meshPhysicalMaterial
      color={color}
      metalness={metalness}
      roughness={roughness}
      clearcoat={0.8}
      clearcoatRoughness={0.2}
      transparent={xray}
      opacity={xray ? 0.25 : 1}
      side={THREE.DoubleSide}
      depthWrite={!xray}
    />
  );
}

function AnimatedPart({ children, position, spread, exploded }) {
  const ref = useRef();
  const target = useRef(new THREE.Vector3(...position));
  useFrame((_, delta) => {
    if (!ref.current) return;
    target.current.set(...(exploded ? spread : position));
    ref.current.position.lerp(
      target.current,
      1 - Math.exp(-4.5 * delta)
    );
  });
  return <group ref={ref} position={position}>{children}</group>;
}

function Wheel({ xray, rear = false }) {
  const radius = rear ? 0.43 : 0.37;
  return (
    <group rotation={[0, 0, Math.PI / 2]}>
      <mesh castShadow>
        <cylinderGeometry args={[radius, radius, 0.29, 64]} />
        <Mat color="#090b0b" roughness={0.96} xray={xray} />
      </mesh>
      <mesh position={[0, 0.15, 0]}>
        <cylinderGeometry args={[0.245, 0.245, 0.02, 48]} />
        <Mat color="#78817e" metalness={0.9} xray={xray} />
      </mesh>
      <mesh position={[0, -0.15, 0]}>
        <cylinderGeometry args={[0.245, 0.245, 0.02, 48]} />
        <Mat color="#78817e" metalness={0.9} xray={xray} />
      </mesh>
      <mesh position={[0, 0.17, 0]}>
        <cylinderGeometry args={[0.075, 0.075, 0.03, 32]} />
        <Mat color="#c7a56b" metalness={0.95} />
      </mesh>
      {Array.from({ length: 10 }, (_, i) => (
        <mesh key={i} position={[0, 0.165, 0]} rotation={[0, i * Math.PI / 5, 0]}>
          <boxGeometry args={[0.018, 0.012, 0.34]} />
          <Mat color="#c1c9c5" metalness={0.9} />
        </mesh>
      ))}
    </group>
  );
}

function Link({ a, b, xray }) {
  const start = new THREE.Vector3(...a);
  const end = new THREE.Vector3(...b);
  const direction = end.clone().sub(start);
  return (
    <mesh
      position={start.clone().add(end).multiplyScalar(0.5)}
      quaternion={new THREE.Quaternion().setFromUnitVectors(
        new THREE.Vector3(0, 1, 0),
        direction.clone().normalize()
      )}
    >
      <cylinderGeometry args={[0.014, 0.014, direction.length(), 10]} />
      <Mat color={METAL} metalness={0.9} xray={xray} />
    </mesh>
  );
}

function Wing({ rear = false, xray }) {
  const width = rear ? 1.75 : 2.1;
  return (
    <group>
      <RoundedBox args={[width, 0.075, 0.36]} radius={0.025} smoothness={4}>
        <Mat xray={xray} />
      </RoundedBox>
      <RoundedBox
        position={[0, rear ? 0.24 : -0.12, 0.08]}
        args={[width * 0.88, 0.045, 0.18]}
        radius={0.018}
      >
        <Mat color={RED} xray={xray} />
      </RoundedBox>
      {[-1, 1].map(side => (
        <mesh key={side} position={[side * (width / 2 - 0.05), 0, 0]}>
          <boxGeometry args={[0.055, rear ? 0.5 : 0.28, 0.32]} />
          <Mat xray={xray} />
        </mesh>
      ))}
    </group>
  );
}

function CarModel({ mode }) {
  const exploded = mode === 'exploded';
  const xray = mode === 'xray';

  return (
    <group scale={1.08} rotation={[0.02, -0.15, 0]}>
      {/* Floor and diffuser */}
      <AnimatedPart position={[0, 0.12, 0]} spread={[0, -0.55, 0]} exploded={exploded}>
        <RoundedBox args={[1.7, 0.07, 3.45]} radius={0.03} smoothness={4}>
          <Mat color="#080d0c" xray={xray} />
        </RoundedBox>
        {[-0.5, -0.25, 0.25, 0.5].map(x => (
          <mesh key={x} position={[x, -0.12, 1.45]}>
            <boxGeometry args={[0.045, 0.22, 0.55]} />
            <Mat color={METAL} xray={xray} />
          </mesh>
        ))}
      </AnimatedPart>

      {/* Main chassis and body */}
      <AnimatedPart position={[0, 0, 0]} spread={[0, 0.7, 0]} exploded={exploded}>
        <RoundedBox args={[0.76, 0.48, 2.5]} radius={0.17} smoothness={8}>
          <Mat color={RED} metalness={0.55} xray={xray} />
        </RoundedBox>
        <RoundedBox position={[0, 0.38, -0.1]} args={[0.48, 0.42, 1.4]} radius={0.16} smoothness={8}>
          <Mat color={RED} xray={xray} />
        </RoundedBox>

        {/* Cockpit */}
        <mesh position={[0, 0.63, -0.3]}>
          <torusGeometry args={[0.27, 0.04, 12, 48]} />
          <Mat color={CARBON} />
        </mesh>
        <mesh position={[0, 0.63, -0.3]}>
          <circleGeometry args={[0.23, 48]} />
          <meshPhysicalMaterial color="#102027" metalness={0.7} roughness={0.12} />
        </mesh>

        {/* Halo */}
        <mesh position={[0, 0.81, -0.3]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.34, 0.027, 12, 64, Math.PI]} />
          <Mat color={METAL} metalness={0.95} />
        </mesh>
        <mesh position={[0, 0.81, 0.02]}>
          <cylinderGeometry args={[0.025, 0.025, 0.36, 12]} />
          <Mat color={METAL} metalness={0.95} />
        </mesh>
      </AnimatedPart>

      {/* Sidepods */}
      {[-1, 1].map(side => (
        <AnimatedPart
          key={side}
          position={[side * 0.58, 0.32, 0.05]}
          spread={[side * 1.15, 0.5, 0.05]}
          exploded={exploded}
        >
          <RoundedBox args={[0.48, 0.34, 1.25]} radius={0.14} smoothness={8}>
            <Mat color="#861d1c" xray={xray} />
          </RoundedBox>
          <RoundedBox position={[0, 0.17, -0.05]} args={[0.4, 0.04, 0.8]} radius={0.02}>
            <Mat color={RED} xray={xray} />
          </RoundedBox>
        </AnimatedPart>
      ))}

      {/* Front wing */}
      <AnimatedPart position={[0, 0.16, -2.05]} spread={[0, 0.35, -2.75]} exploded={exploded}>
        <Wing xray={xray} />
      </AnimatedPart>

      {/* Rear wing */}
      <AnimatedPart position={[0, 0.95, 1.9]} spread={[0, 1.25, 2.5]} exploded={exploded}>
        <Wing rear xray={xray} />
        <mesh position={[0, -0.32, 0]}>
          <boxGeometry args={[0.07, 0.6, 0.08]} />
          <Mat xray={xray} />
        </mesh>
      </AnimatedPart>

      {/* Engine cover */}
      <AnimatedPart position={[0, 0.48, 0.85]} spread={[0, 0.95, 1.3]} exploded={exploded}>
        <mesh>
          <coneGeometry args={[0.3, 0.95, 8]} />
          <Mat color={RED} xray={xray} />
        </mesh>
        <mesh position={[0, -0.08, 0.52]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.12, 0.025, 10, 32]} />
          <Mat color={METAL} />
        </mesh>
      </AnimatedPart>

      {/* Four wheels */}
      {[
        [-0.9, 0.39, -1.3, false],
        [0.9, 0.39, -1.3, false],
        [-1, 0.43, 1.25, true],
        [1, 0.43, 1.25, true]
      ].map(([x, y, z, rear], i) => (
        <AnimatedPart
          key={i}
          position={[x, y, z]}
          spread={[x * 1.55, y + 0.2, z * 1.12]}
          exploded={exploded}
        >
          <Wheel rear={rear} xray={xray} />
        </AnimatedPart>
      ))}

      {/* Suspension */}
      {[-1, 1].flatMap(side => [
        <Link key={'a' + side} a={[side * 0.38, 0.38, -1.1]} b={[side * 0.9, 0.42, -1.3]} xray={xray} />,
        <Link key={'b' + side} a={[side * 0.38, 0.53, -1.05]} b={[side * 0.9, 0.53, -1.3]} xray={xray} />,
        <Link key={'c' + side} a={[side * 0.4, 0.38, 1]} b={[side, 0.45, 1.25]} xray={xray} />,
        <Link key={'d' + side} a={[side * 0.4, 0.54, 1.02]} b={[side, 0.54, 1.25]} xray={xray} />
      ])}
    </group>
  );
}

function Scene({ mode }) {
  return (
    <>
      <color attach="background" args={['#e8e6df']} />
      <ambientLight intensity={0.7} />
      <directionalLight position={[4, 7, -3]} intensity={2.5} castShadow />
      <directionalLight position={[-5, 3, 5]} intensity={1.2} color="#d8e1e1" />
      <spotLight position={[0, 6, 1]} intensity={1.4} angle={0.6} penumbra={0.8} />
      <Environment preset="studio" />
      <PresentationControls
        global
        snap={{ mass: 1.1, tension: 150 }}
        rotation={[0, -0.28, 0]}
        polar={[-0.58, 0.58]}
        azimuth={[-Math.PI, Math.PI]}
      >
        <CarModel mode={mode} />
      </PresentationControls>
      <ContactShadows position={[0, -0.18, 0]} opacity={0.38} scale={9} blur={2.7} far={4} />
    </>
  );
}

const MODES = [
  { id: 'assembled', label: 'ASSEMBLED' },
  { id: 'exploded', label: 'EXPLODED' },
  { id: 'xray', label: 'X-RAY' }
];

export default function CarScene() {
  const [mode, setMode] = useState('assembled');

  return (
    <div className="car-experience">
      <div className="car-canvas" aria-label="Interactive 3D concept racing car">
        <Canvas
          shadows
          dpr={[1, 1.5]}
          camera={{ position: [5.8, 3.6, -6.5], fov: 34 }}
          gl={{ antialias: true, alpha: true }}
        >
          <Scene mode={mode} />
        </Canvas>
      </div>

      <div className="car-controls" role="group" aria-label="Car visualisation modes">
        {MODES.map(item => (
          <button
            key={item.id}
            type="button"
            className={mode === item.id ? 'selected' : ''}
            aria-pressed={mode === item.id}
            onClick={() => setMode(item.id)}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div className="car-mode-note">
        <span className="instruction-dot" />
        {mode === 'assembled' && 'DRAG TO ROTATE / INSPECT THE MACHINE'}
        {mode === 'exploded' && 'MAJOR SYSTEMS SEPARATED / CONCEPTUAL VIEW'}
        {mode === 'xray' && 'TRANSLUCENT MATERIAL STUDY / CONCEPTUAL VIEW'}
      </div>

      <div className="car-component-key">
        <span>01 / AERODYNAMIC PACKAGE</span>
        <span>02 / MONOCOQUE</span>
        <span>03 / FLOOR & DIFFUSER</span>
        <span>04 / REAR WING</span>
      </div>
    </div>
  );
}
