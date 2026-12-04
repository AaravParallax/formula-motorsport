
import React, { useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import {
  ContactShadows,
  Environment,
  Html,
  PresentationControls,
  RoundedBox
} from '@react-three/drei';
import * as THREE from 'three';

const RED = '#c83227';
const CARBON = '#171b1a';
const METAL = '#a8aaa5';
const GLASS = '#111c20';

function Surface({ color = CARBON, metalness = 0.35, roughness = 0.32, xray = false }) {
  return (
    <meshPhysicalMaterial
      color={color}
      metalness={metalness}
      roughness={roughness}
      transparent={xray}
      opacity={xray ? 0.25 : 1}
      transmission={xray ? 0.12 : 0}
      side={THREE.DoubleSide}
      clearcoat={0.7}
      clearcoatRoughness={0.25}
    />
  );
}

function Wheel({ position, xray }) {
  return (
    <group position={position} rotation={[0, 0, Math.PI / 2]}>
      <mesh castShadow>
        <cylinderGeometry args={[0.43, 0.43, 0.3, 64]} />
        <Surface color="#101211" roughness={0.94} xray={xray} />
      </mesh>
      <mesh position={[0, 0.157, 0]}>
        <cylinderGeometry args={[0.27, 0.27, 0.012, 48]} />
        <Surface color={METAL} metalness={0.9} roughness={0.2} xray={xray} />
      </mesh>
      <mesh position={[0, -0.157, 0]}>
        <cylinderGeometry args={[0.27, 0.27, 0.012, 48]} />
        <Surface color={METAL} metalness={0.9} roughness={0.2} xray={xray} />
      </mesh>
      <mesh position={[0, 0.17, 0]}>
        <cylinderGeometry args={[0.095, 0.095, 0.025, 32]} />
        <Surface color={RED} metalness={0.8} roughness={0.2} />
      </mesh>
      <mesh position={[0, 0.13, 0]}>
        <torusGeometry args={[0.2, 0.012, 10, 48]} />
        <Surface color="#777c78" metalness={0.9} />
      </mesh>
    </group>
  );
}

function Strut({ start, end, xray }) {
  const a = new THREE.Vector3(...start);
  const b = new THREE.Vector3(...end);
  const direction = b.clone().sub(a);

  return (
    <mesh
      position={a.clone().add(b).multiplyScalar(0.5)}
      quaternion={new THREE.Quaternion().setFromUnitVectors(
        new THREE.Vector3(0, 1, 0),
        direction.clone().normalize()
      )}
    >
      <cylinderGeometry args={[0.018, 0.018, direction.length(), 12]} />
      <Surface color={METAL} metalness={0.85} xray={xray} />
    </mesh>
  );
}

function AnimatedPart({ children, position, spread, exploded }) {
  const ref = useRef();
  const base = useRef(new THREE.Vector3(...position));
  const apart = useRef(new THREE.Vector3(...spread));

  useFrame((_, delta) => {
    if (!ref.current) return;
    const target = exploded ? apart.current : base.current;
    ref.current.position.lerp(target, 1 - Math.exp(-5 * delta));
  });

  return <group ref={ref} position={position}>{children}</group>;
}

function CarModel({ mode }) {
  const exploded = mode === 'exploded';
  const xray = mode === 'xray';

  return (
    <group scale={1.12} rotation={[0.02, -0.18, 0]}>
      {/* Central survival cell */}
      <AnimatedPart
        position={[0, 0.48, -0.05]}
        spread={[0, 0.85, -0.05]}
        exploded={exploded}
      >
        <RoundedBox args={[0.76, 0.42, 2.2]} radius={0.13} smoothness={5} castShadow>
          <Surface color={CARBON} metalness={0.65} xray={xray} />
        </RoundedBox>

        <mesh position={[0, 0.2, 0.1]} castShadow>
          <sphereGeometry args={[0.34, 40, 28]} />
          <Surface color={RED} metalness={0.5} roughness={0.24} xray={xray} />
        </mesh>

        {/* Cockpit opening */}
        <mesh position={[0, 0.42, 0.38]}>
          <sphereGeometry args={[0.245, 32, 20]} />
          <Surface color={GLASS} metalness={0.7} roughness={0.12} xray={xray} />
        </mesh>

        {/* Halo */}
        <mesh position={[0, 0.57, 0.38]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.32, 0.027, 12, 64, Math.PI]} />
          <Surface color={METAL} metalness={0.95} roughness={0.18} />
        </mesh>
        <mesh position={[0, 0.57, 0.68]}>
          <cylinderGeometry args={[0.025, 0.025, 0.36, 12]} />
          <Surface color={METAL} metalness={0.9} />
        </mesh>
      </AnimatedPart>

      {/* Front nose and wing */}
      <AnimatedPart
        position={[0, 0.34, 1.48]}
        spread={[0, 0.12, 2.25]}
        exploded={exploded}
      >
        <mesh position={[0, 0.03, 0.2]} rotation={[Math.PI / 2, 0, 0]} castShadow>
          <coneGeometry args={[0.39, 1.65, 5]} />
          <Surface color={RED} metalness={0.48} roughness={0.25} xray={xray} />
        </mesh>
        <RoundedBox args={[2.15, 0.075, 0.38]} radius={0.035} smoothness={4} position={[0, -0.2, 1.05]} castShadow>
          <Surface color={CARBON} metalness={0.55} xray={xray} />
        </RoundedBox>
        <mesh position={[0, -0.08, 1.08]}>
          <boxGeometry args={[1.75, 0.045, 0.18]} />
          <Surface color={RED} />
        </mesh>
        {[-1, 1].map(side => (
          <mesh key={side} position={[side * 1.04, -0.08, 1.05]}>
            <boxGeometry args={[0.055, 0.27, 0.35]} />
            <Surface color={CARBON} xray={xray} />
          </mesh>
        ))}
      </AnimatedPart>

      {/* Sidepods */}
      {[-1, 1].map(side => (
        <AnimatedPart
          key={side}
          position={[side * 0.57, 0.36, -0.38]}
          spread={[side * 1.25, 0.3, -0.38]}
          exploded={exploded}
        >
          <RoundedBox args={[0.48, 0.34, 1.08]} radius={0.12} smoothness={6} castShadow>
            <Surface color={CARBON} metalness={0.5} xray={xray} />
          </RoundedBox>
          <mesh position={[0, 0.13, 0]}>
            <boxGeometry args={[0.34, 0.025, 0.75]} />
            <Surface color={RED} />
          </mesh>
        </AnimatedPart>
      ))}

      {/* Floor and diffuser */}
      <AnimatedPart
        position={[0, 0.13, -0.12]}
        spread={[0, -0.7, -0.12]}
        exploded={exploded}
      >
        <RoundedBox args={[1.92, 0.055, 2.5]} radius={0.025} smoothness={3}>
          <Surface color="#0d100f" metalness={0.55} xray={xray} />
        </RoundedBox>
        {[-0.55, 0, 0.55].map(x => (
          <mesh key={x} position={[x, -0.07, -1.12]}>
            <boxGeometry args={[0.045, 0.2, 0.48]} />
            <Surface color={METAL} metalness={0.8} xray={xray} />
          </mesh>
        ))}
      </AnimatedPart>

      {/* Rear engine cover and wing */}
      <AnimatedPart
        position={[0, 0.78, -0.85]}
        spread={[0, 1.05, -1.75]}
        exploded={exploded}
      >
        <mesh castShadow>
          <coneGeometry args={[0.43, 1.35, 6]} />
          <Surface color={RED} metalness={0.48} roughness={0.25} xray={xray} />
        </mesh>
        <mesh position={[0, 0.3, 0.42]}>
          <torusGeometry args={[0.16, 0.045, 12, 32]} />
          <Surface color={CARBON} metalness={0.6} />
        </mesh>
        <mesh position={[0, 0.38, -0.92]} castShadow>
          <boxGeometry args={[1.9, 0.075, 0.34]} />
          <Surface color={CARBON} metalness={0.65} xray={xray} />
        </mesh>
        <mesh position={[0, 0.65, -0.92]}>
          <boxGeometry args={[1.72, 0.06, 0.2]} />
          <Surface color={RED} />
        </mesh>
        {[-1, 1].map(side => (
          <mesh key={side} position={[side * 0.72, 0.15, -0.92]}>
            <boxGeometry args={[0.055, 0.5, 0.08]} />
            <Surface color={CARBON} />
          </mesh>
        ))}
      </AnimatedPart>

      {/* Four wheels */}
      {[
        [-0.91, 0.4, 1.23],
        [0.91, 0.4, 1.23],
        [-0.91, 0.4, -1.25],
        [0.91, 0.4, -1.25]
      ].map((p, i) => (
        <AnimatedPart
          key={i}
          position={p}
          spread={[p[0] * 1.7, p[1] + 0.15, p[2] * 1.12]}
          exploded={exploded}
        >
          <Wheel position={[0, 0, 0]} xray={xray} />
        </AnimatedPart>
      ))}

      {/* Suspension links */}
      {[-1, 1].flatMap(side => [
        <Strut
          key={`front-a-${side}`}
          start={[side * 0.4, 0.38, 1.02]}
          end={[side * 0.9, 0.4, 1.23]}
          xray={xray}
        />,
        <Strut
          key={`front-b-${side}`}
          start={[side * 0.4, 0.48, 0.95]}
          end={[side * 0.9, 0.48, 1.23]}
          xray={xray}
        />,
        <Strut
          key={`rear-a-${side}`}
          start={[side * 0.4, 0.38, -1.02]}
          end={[side * 0.9, 0.4, -1.25]}
          xray={xray}
        />,
        <Strut
          key={`rear-b-${side}`}
          start={[side * 0.4, 0.48, -0.95]}
          end={[side * 0.9, 0.48, -1.25]}
          xray={xray}
        />
      ])}
    </group>
  );
}

function Scene({ mode }) {
  return (
    <>
      <ambientLight intensity={0.65} />
      <directionalLight position={[4, 7, 5]} intensity={2.5} castShadow />
      <spotLight position={[-5, 5, -3]} intensity={2.2} angle={0.55} penumbra={0.8} />
      <pointLight position={[0, 2, 4]} intensity={0.7} color="#e16b61" />
      <Environment preset="studio" />

      <PresentationControls
        global
        snap={{ mass: 1.5, tension: 150 }}
        rotation={[0, -0.35, 0]}
        polar={[-0.45, 0.45]}
        azimuth={[-Math.PI, Math.PI]}
        config={{ mass: 1.5, tension: 170 }}
      >
        <CarModel mode={mode} />
      </PresentationControls>

      <ContactShadows
        position={[0, -0.12, 0]}
        opacity={0.42}
        scale={9}
        blur={2.8}
        far={4}
      />
    </>
  );
}

const modes = [
  { id: 'assembled', label: 'ASSEMBLED' },
  { id: 'exploded', label: 'EXPLODED' },
  { id: 'xray', label: 'X-RAY' }
];

export default function CarScene() {
  const [mode, setMode] = useState('assembled');

  return (
    <div className="car-experience">
      <div className="car-canvas" aria-label="Interactive three-dimensional concept race car">
        <Canvas
          shadows
          dpr={[1, 1.5]}
          camera={{ position: [5.3, 3.3, 6.2], fov: 34 }}
          gl={{ antialias: true, alpha: true }}
        >
          <Scene mode={mode} />
        </Canvas>
      </div>

      <div className="car-controls" role="group" aria-label="Car visualisation modes">
        {modes.map(item => (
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
        {mode === 'assembled' && 'DRAG TO ROTATE / EXPLORE THE EXTERIOR'}
        {mode === 'exploded' && 'COMPONENTS SEPARATED / CONCEPTUAL VIEW'}
        {mode === 'xray' && 'TRANSLUCENT STRUCTURE / CONCEPTUAL VIEW'}
      </div>

      <div className="car-component-key">
        <span>01 / FRONT WING</span>
        <span>02 / SURVIVAL CELL</span>
        <span>03 / FLOOR</span>
        <span>04 / REAR WING</span>
      </div>
    </div>
  );
                 }
           
