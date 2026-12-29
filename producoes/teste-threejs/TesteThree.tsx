import React, { useLayoutEffect, useMemo } from "react";
import { ThreeCanvas } from "@remotion/three";
import { useThree } from "@react-three/fiber";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

/** Teste técnico do Three.js no Remotion: 5 s, sem marca. Tudo depende só do quadro (nunca de relógio). */
export const TESTE_THREE_FRAMES = 150;

const ESFERAS = 14;

/** Reflexos do metal: ambiente de estúdio gerado por código, sem baixar arquivo HDR. */
const Estudio: React.FC = () => {
  const { gl, scene } = useThree();
  useLayoutEffect(() => {
    const pmrem = new THREE.PMREMGenerator(gl);
    const alvo = pmrem.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = alvo.texture;
    scene.environmentIntensity = 0.55;
    return () => {
      scene.environment = null;
      alvo.dispose();
      pmrem.dispose();
    };
  }, [gl, scene]);
  return null;
};

const Cena: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const volta = (frame / TESTE_THREE_FRAMES) * Math.PI * 2;
  const entrada = interpolate(frame, [0, 1.2 * fps], [0, 1], {
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const esferas = useMemo(() => Array.from({ length: ESFERAS }, (_, i) => (i / ESFERAS) * Math.PI * 2), []);

  return (
    <>
      <Estudio />
      <directionalLight position={[4, 6, 5]} intensity={2.2} />
      <pointLight position={[-4, -2, 3]} intensity={40} color="#4f7dff" />
      <group scale={0.6 + 0.4 * entrada} rotation={[0.35, volta * 0.5 - 0.8 * (1 - entrada), 0]}>
        <mesh>
          <torusKnotGeometry args={[1, 0.32, 260, 40]} />
          <meshStandardMaterial color="#e8a04a" metalness={1} roughness={0.2} />
        </mesh>
      </group>
      <group rotation={[1.15, 0.25, volta / 2]}>
        {esferas.map((a, i) => (
          <mesh
            key={i}
            position={[Math.cos(a) * 2.25 * entrada, Math.sin(a) * 2.25 * entrada, Math.sin(volta + a * 2) * 0.25]}
          >
            <sphereGeometry args={[0.1, 32, 32]} />
            <meshStandardMaterial color="#dfe6f5" metalness={0.9} roughness={0.15} />
          </mesh>
        ))}
      </group>
    </>
  );
};

export const TesteThree: React.FC = () => {
  const { width, height } = useVideoConfig();
  return (
    <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 45%, #1d2436 0%, #07090f 70%)" }}>
      <ThreeCanvas width={width} height={height} camera={{ position: [0, 0, 9.5], fov: 45 }}>
        <Cena />
      </ThreeCanvas>
    </AbsoluteFill>
  );
};
