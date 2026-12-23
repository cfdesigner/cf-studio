// Peças 3D do teste: material toon, contorno escuro, câmera por take.
import React, { useLayoutEffect } from "react";
import { useThree } from "@react-three/fiber";
import * as THREE from "three";
import { Easing, interpolate } from "remotion";
import { colors } from "../../design-systems/cfdesigner/tokens";

export const c = colors.cinema;
export const TRACO = "#050607";

const degraus = (() => {
  const t = new THREE.DataTexture(
    new Uint8Array([95, 165, 225, 255]),
    4,
    1,
    THREE.RedFormat,
  );
  t.minFilter = THREE.NearestFilter;
  t.magFilter = THREE.NearestFilter;
  t.needsUpdate = true;
  return t;
})();

type V3 = [number, number, number];

export const Toon: React.FC<{ cor: string }> = ({ cor }) => (
  <meshToonMaterial color={cor} gradientMap={degraus} />
);

/** Caixa com contorno escuro (casca invertida). */
export const Bloco: React.FC<{
  t: V3;
  p: V3;
  cor: string;
  r?: V3;
  traco?: number;
}> = ({ t, p, cor, r, traco = 0.018 }) => (
  <group position={p} rotation={r}>
    <mesh castShadow receiveShadow>
      <boxGeometry args={t} />
      <Toon cor={cor} />
    </mesh>
    {traco > 0 ? (
      <mesh>
        <boxGeometry
          args={[t[0] + traco * 2, t[1] + traco * 2, t[2] + traco * 2]}
        />
        <meshBasicMaterial color={TRACO} side={THREE.BackSide} />
      </mesh>
    ) : null}
  </group>
);

export const Cilindro: React.FC<{
  raio: number;
  alt: number;
  p: V3;
  cor: string;
  r?: V3;
  traco?: number;
}> = ({ raio, alt, p, cor, r, traco = 0.02 }) => (
  <group position={p} rotation={r}>
    <mesh castShadow receiveShadow>
      <cylinderGeometry args={[raio, raio, alt, 64]} />
      <Toon cor={cor} />
    </mesh>
    <mesh>
      <cylinderGeometry
        args={[raio + traco, raio + traco, alt + traco * 2, 64]}
      />
      <meshBasicMaterial color={TRACO} side={THREE.BackSide} />
    </mesh>
  </group>
);

/** Um movimento de câmera por take, sempre andando (ponto A até ponto B). */
export const Camera: React.FC<{
  frame: number;
  dur: number;
  de: V3;
  ate: V3;
  alvoDe: V3;
  alvoAte?: V3;
  fov?: number;
}> = ({ frame, dur, de, ate, alvoDe, alvoAte = alvoDe, fov = 42 }) => {
  const camera = useThree((s) => s.camera) as THREE.PerspectiveCamera;
  useLayoutEffect(() => {
    const k = interpolate(frame, [0, dur], [0, 1], {
      easing: Easing.bezier(0.3, 0.1, 0.4, 1),
      extrapolateRight: "clamp",
    });
    const mix = (a: V3, b: V3) => a.map((v, i) => v + (b[i] - v) * k) as V3;
    camera.fov = fov;
    camera.position.set(...mix(de, ate));
    camera.lookAt(...mix(alvoDe, alvoAte));
    camera.updateProjectionMatrix();
  });
  return null;
};
