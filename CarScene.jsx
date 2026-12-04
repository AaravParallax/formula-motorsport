
import React, { useEffect, useRef } from 'react';
import { Canvas } from '@react-three/fiber';
import {
  ContactShadows,
  Environment,
  Float,
  PresentationControls
} from '@react-three/drei';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import * as THREE from 'three';

gsap.registerPlugin(ScrollTrigger);

const RED = '#d62e24';
const CARBON = '#202522';
const METAL = '#a9aaa5';

function Material({ color, metalness = 0.2, roughness = 0.4 }) {
  return (
    <meshStandardMaterial
      color={color}
      metalness={metalness}
      roughness={roughness}
    />
  );
}

function Wheel({ position }) {
  return (
    <group position={position} rotation={[0, 0, Math.PI / 2]}>
      <mesh castShadow receiveShadow>
        <cylinderGeometry args={[0.43, 0.43, 0.29, 48]} />
        <Material color="#111311" roughness={0.92} />
      </mesh>

      <mesh position={[0, 0.151, 0]}>
        <cylinderGeometry args={[0.255, 0.255, 0.014, 40]} />
        <Material color={METAL} metalness={0.85} roughness={0.25} />
      </mesh>

      <mesh position={[0, -0.151, 0]}>
        <cylinderGeometry args={[0.255, 0.255, 0.014, 40]} />
        <Material color={METAL} metalness={0.85} roughness={0.25} />
      </mesh>

      <mesh position={[0, 0.164, 0]}>
        <cylinderGeometry args={[0.09, 0.09, 0.02, 24]} />
        <Material color={RED} metalness={0.7} roughness={0.25} />
      </mesh>

      <mesh position={[0, 0.13, 0]}>
        <torusGeometry args={[0.19, 0.012, 8, 32]} />
        <Material color="#777a75" metalness={0.8} />
      </mesh>
    </group>
  );
}

function Strut({ a, b }) {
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
      <cylinderGeometry args={[0.018, 0.018, direction.length(), 10]} />
      <Material color="#777a75" metalness={0.85} roughness={0.3} />
    </mesh>
  );
}

function RaceCar() {
  return (
    <group scale={1.05} rotation={[0.02, -0.3, 0]}>

      {/* Main chassis */}
      <mesh position={[0, 0.43, 0]} castShadow>
        <boxGeometry args={[0.88, 0.34, 2.65]} />
        <Material color={CARBON} metalness={0.65} roughness={0.34} />
      </mesh>

      {/* Central body */}
      <mesh position={[0, 0.63, -0.25]} castShadow>
        <boxGeometry args={[0.73, 0.35, 1.5]} />
        <Material color={RED} metalness={0.38} roughness={0.3} />
      </mesh>

      {/* Front nose */}
      <mesh position={[0, 0.35, 1.62]} rotation={[Math.PI / 2, 0, 0]} castShadow>
        <coneGeometry args={[0.43, 1.6, 4]} />
        <Material color={RED} metalness={0.38} roughness={0.28} />
      </mesh>

      {/* Nose tip */}
      <mesh position={[0, 0.25, 2.37]}>
        <boxGeometry args={[0.12, 0.11, 0.5]} />
        <Material color="#dedbd2" metalness={0.5} />
      </mesh>

      {/* Sidepods */}
      {[-1, 1].map(side => (
        <group key={side} position={[side * 0.55, 0.38, -0.35]}>
          <mesh castShadow>
            <boxGeometry args={[0.42, 0.34, 1.12]} />
            <Material color={CARBON} metalness={0.5} roughness={0.3} />
          </mesh>
          <mesh position={[side * 0.02, 0.08, 0]}>
            <boxGeometry args={[0.43, 0.035, 0.78]} />
            <Material color={RED} />
          </mesh>
        </group>
      ))}

      {/* Engine cover */}
      <mesh position={[0, 0.83, -0.65]} castShadow>
        <coneGeometry args={[0.47, 1.25, 5]} />
        <Material color={RED} metalness={0.4} roughness={0.3} />
      </mesh>

      {/* Air intake */}
      <mesh position={[0, 1.02, -0.2]}>
        <torusGeometry args={[0.17, 0.055, 12, 32]} />
        <Material color="#111512" metalness={0.3} />
      </mesh>

      {/* Cockpit */}
      <mesh position={[0, 0.69, 0.58]} castShadow>
        <sphereGeometry args={[0.34, 32, 20]} />
        <Material color="#101614" metalness={0.75} roughness={0.15} />
      </mesh>

      {/* Halo */}
      <mesh position={[0, 0.88, 0.48]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.36, 0.026, 12, 48, Math.PI]} />
        <Material color={METAL} metalness={0.95} roughness={0.2} />
      </mesh>

      <mesh position={[0, 0.9, 0.81]}>
        <cylinderGeometry args={[0.025, 0.025, 0.38, 12]} />
        <Material color={METAL} metalness={0.9} />
      </mesh>

      {/* Front wing */}
      <mesh position={[0, 0.12, 2.45]} castShadow>
        <boxGeometry args={[2.25, 0.075, 0.42]} />
        <Material color={CARBON} metalness={0.6} />
      </mesh>

      <mesh position={[0, 0.26, 2.47]}>
        <boxGeometry args={[1.85, 0.055, 0.2]} />
        <Material color={RED} />
      </mesh>

      {/* Front wing endplates */}
      {[-1, 1].map(side => (
        <mesh key={side} position={[side * 1.08, 0.2, 2.46]}>
          <boxGeometry args={[0.055, 0.28, 0.42]} />
          <Material color={CARBON} metalness={0.5} />
        </mesh>
      ))}

      {/* Rear wing */}
      <mesh position={[0, 1.08, -1.65]} castShadow>
        <boxGeometry args={[1.95, 0.09, 0.37]} />
        <Material color={CARBON} metalness={0.7} />
      </mesh>

      <mesh position={[0, 1.36, -1.65]}>
        <boxGeometry args={[1.75, 0.065, 0.22]} />
        <Material color={RED} />
      </mesh>

      {[-1, 1].map(side => (
        <mesh key={side} position={[side * 0.8, 0.78, -1.65]}>
          <boxGeometry args={[0.06, 0.75, 0.1]} />
          <Material color={CARBON} />
        </mesh>
      ))}

      {/* Wheels */}
      <Wheel position={[-0.9, 0.4, 1.35]} />
      <Wheel position={[0.9, 0.4, 1.35]} />
      <Wheel position={[-0.9, 0.4, -1.3]} />
      <Wheel position={[0.9, 0.4, -1.3]} />

      {/* Suspension */}
      {[-1, 1].flatMap(side => [
        <Strut
          key={`front-${side}`}
          a={[side * 0.43, 0.4, 1.15]}
          b={[side * 0.9, 0.4, 1.35]}
        />,
        <Strut
          key={`rear-${side}`}
          a={[side * 0.43, 0.4, -1.1]}
          b={[side * 0.9, 0.4, -1.3]}
        />
      ])}

      {/* Floor */}
      <mesh position={[0, 0.14, -0.15]}>
        <boxGeometry args={[1.9, 0.045, 2.35]} />
        <Material color="#111512" metalness={0.4} />
      </mesh>

      {/* Red technical accents */}
      {[-1, 1].map(side => (
        <mesh key={side} position={[side * 0.7, 0.29, -0.8]}>
          <boxGeometry args={[0.025, 0.035, 0.65]} />
          <Material color={RED} />
        </mesh>
      ))}
    </group>
  );
}

export default function CarScene() {
  const scrollRig = useRef();

  useEffect(() => {
    if (!scrollRig.current) return;

    const animation = gsap.to(scrollRig.current.rotation, {
      y: 0.85,
      ease: 'none',
      scrollTrigger: {
        trigger: '.machine-section',
        start: 'top bottom',
        end: 'bottom top',
        scrub: 1
      }
    });

    return () => {
      animation.scrollTrigger?.kill();
      animation.kill();
    };
  }, []);

  return (
    <div
      className="car-canvas"
      aria-label="Interactive three-dimensional conceptual racing car. Drag to rotate."
    >
      <Canvas
        shadows
        dpr={[1, 1.5]}
        camera={{ position: [5.2, 3.1, 5.8], fov: 36 }}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={0.8} />

        <directionalLight
          position={[4, 7, 5]}
          intensity={2.5}
          castShadow
          shadow-mapSize-width={1024}
          shadow-mapSize-height={1024}
        />

        <spotLight
          position={[-5, 4, -2]}
          intensity={2}
          angle={0.5}
          penumbra={0.8}
        />

        <pointLight position={[0, 2, 4]} intensity={0.6} color="#e16b61" />

        <Environment preset="city" />

        <group ref={scrollRig}>
          <Float
            speed={1.1}
            rotationIntensity={0.025}
            floatIntensity={0.08}
          >
            <PresentationControls
              global
              snap={{ mass: 2, tension: 160 }}
              rotation={[0, -0.2, 0]}
              polar={[-0.2, 0.2]}
              azimuth={[-Math.PI, Math.PI]}
              config={{ mass: 2, tension: 180 }}
            >
              <RaceCar />
            </PresentationControls>
          </Float>
        </group>

        <ContactShadows
          position={[0, -0.12, 0]}
          opacity={0.4}
          scale={8}
          blur={2.6}
          far={4}
        />
      </Canvas>

      <span className="scene-instruction">
        <span className="instruction-dot" />
        DRAG TO INSPECT
      </span>
    </div>
  );
        }
      
