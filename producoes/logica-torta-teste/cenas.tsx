// Os dois cenários do teste: rua de dia e sala de entrevista, em cores vivas.
import React from "react";
import { random, interpolate } from "remotion";
import { Bloco, Cilindro, Camera, c } from "./motor";
import { Mascote } from "./mascote";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/** Prédio com janelas; claras. */
const Predio: React.FC<{
  x: number;
  z: number;
  l: number;
  a: number;
  cor: string;
  s: string;
  janela?: string;
  apagada?: string;
}> = ({ x, z, l, a, cor, s, janela = "#fff6dc", apagada = "#cfe6f2" }) => (
  <group position={[x, 0, z]}>
    <Bloco t={[l, a, l]} p={[0, a / 2, 0]} cor={cor} />
    {Array.from({ length: Math.floor(a / 0.6) }).flatMap((_, j) =>
      [-1, 0, 1].map((i) => {
        const acesa = random(`${s}-${i}-${j}`) > 0.72;
        return (
          <mesh
            key={`${i}-${j}`}
            position={[i * l * 0.28, 0.5 + j * 0.55, l / 2 + 0.03]}
          >
            <planeGeometry args={[l * 0.16, 0.24]} />
            <meshBasicMaterial color={acesa ? janela : apagada} />
          </mesh>
        );
      }),
    )}
  </group>
);

const Tampa: React.FC<{ p: [number, number, number]; giro?: number }> = ({
  p,
  giro = 0,
}) => (
  <group position={p} rotation={[0, giro, 0]}>
    <Cilindro raio={0.82} alt={0.12} p={[0, 0.06, 0]} cor="#3a4048" />
    <Cilindro
      raio={0.66}
      alt={0.04}
      p={[0, 0.14, 0]}
      cor="#565d66"
      traco={0.012}
    />
    {Array.from({ length: 12 }).map((_, i) => (
      <group key={i} rotation={[0, (i * Math.PI) / 6, 0]}>
        <Bloco
          t={[0.045, 0.025, 0.46]}
          p={[0, 0.17, 0.37]}
          cor={c.inkMuted}
          traco={0}
        />
      </group>
    ))}
    <Cilindro
      raio={0.15}
      alt={0.05}
      p={[0, 0.18, 0]}
      cor="#2e3238"
      traco={0.012}
    />
    <mesh position={[0, 0.02, 0]} rotation={[-Math.PI / 2, 0, 0]}>
      <ringGeometry args={[0.98, 1.08, 64]} />
      <meshBasicMaterial color={c.amber} />
    </mesh>
  </group>
);

export const Rua: React.FC<{ frame: number }> = ({ frame }) => {
  const take = frame < 63 ? 0 : frame < 132 ? 1 : 2;
  const inicio = [0, 63, 132][take];
  const f = frame - inicio;
  const quadrada = interpolate(frame, [142, 156], [0, 1], clamp);
  return (
    <>
      <color attach="background" args={["#5cc8ff"]} />
      <fog attach="fog" args={["#8fd6ff", 18, 48]} />
      {take === 0 ? (
        <Camera
          frame={f}
          dur={63}
          de={[1.7, 2.5, 8.2]}
          ate={[0.7, 2.0, 6.6]}
          alvoDe={[-0.1, 0.2, 0]}
          fov={44}
        />
      ) : null}
      {take === 1 ? (
        <Camera
          frame={f}
          dur={69}
          de={[-2.2, 4.6, 5.6]}
          ate={[0.9, 4.2, 5.2]}
          alvoDe={[0.1, 0.1, 0.4]}
          fov={42}
        />
      ) : null}
      {take === 2 ? (
        <Camera
          frame={f}
          dur={51}
          de={[0, 1.0, 6.4]}
          ate={[0, 1.05, 5.2]}
          alvoDe={[0, 0.8, 0]}
          fov={40}
        />
      ) : null}

      <hemisphereLight args={["#dff3ff", "#7a6a55", 1.7]} />
      <directionalLight
        position={[-4, 6, 4]}
        intensity={2.2}
        color="#fff4dc"
        castShadow
        shadow-mapSize={[2048, 2048]}
        shadow-normalBias={0.02}
      />
      <directionalLight position={[3, 3, -5]} intensity={0.8} color="#ffd9a0" />
      <pointLight
        position={[1.7, 2.7, -0.6]}
        intensity={4}
        color="#ffd9a0"
        distance={14}
      />

      <Bloco t={[5.6, 0.2, 60]} p={[0, -0.1, -18]} cor="#454b55" traco={0} />
      {[-4.1, 4.1].map((x) => (
        <Bloco key={x} t={[2.6, 0.36, 60]} p={[x, -0.06, -18]} cor="#d9dee6" />
      ))}
      {[-2.45, 2.45].map((x) => (
        <Bloco
          key={x}
          t={[0.07, 0.01, 60]}
          p={[x, 0.006, -18]}
          cor="#ffffff"
          traco={0}
        />
      ))}
      {Array.from({ length: 24 }).map((_, i) => (
        <Bloco
          key={i}
          t={[0.13, 0.01, 0.9]}
          p={[0, 0.006, 5 - i * 1.8 - (i < 4 ? 0 : 0)]}
          cor="#ffd21f"
          traco={0}
        />
      ))}
      {Array.from({ length: 8 }).map((_, i) => (
        <React.Fragment key={i}>
          <Predio
            x={-6.3}
            z={-3 - i * 4}
            l={2.4}
            a={3.2 + random(`pe${i}`) * 4}
            cor={["#e8437a", "#1fb574", "#2f6fe0", "#f08a2c"][i % 4]}
            s={`e${i}`}
          />
          <Predio
            x={6.3}
            z={-3 - i * 4}
            l={2.4}
            a={3.2 + random(`pd${i}`) * 4}
            cor={["#7a52d6", "#ead9a6", "#e8434f", "#16a5c9"][i % 4]}
            s={`d${i}`}
          />
        </React.Fragment>
      ))}
      {/* poste */}
      <Cilindro raio={0.06} alt={3} p={[2.9, 1.5, -0.8]} cor="#3a3f4a" />
      <Bloco t={[0.9, 0.08, 0.14]} p={[2.5, 3, -0.8]} cor="#3a3f4a" />
      <mesh position={[2.1, 2.9, -0.8]}>
        <sphereGeometry args={[0.14, 24, 24]} />
        <meshBasicMaterial color="#ffdf9a" />
      </mesh>
      {/* carros ao fundo, andando */}
      {[
        { x: -1.3, z: -9 + frame * 0.025, cor: "#f5c518" },
        { x: 1.3, z: -12 - frame * 0.02, cor: "#e0232f" },
      ].map((car) => (
        <group key={car.x} position={[car.x, 0, car.z]}>
          <Bloco t={[1.3, 0.5, 2.1]} p={[0, 0.45, 0]} cor={car.cor} />
          <Bloco t={[1.1, 0.45, 1.1]} p={[0, 0.93, -0.1]} cor={car.cor} />
          {[-0.4, 0.4].map((x) => (
            <mesh key={x} position={[x, 0.45, 1.07]}>
              <planeGeometry args={[0.24, 0.14]} />
              <meshBasicMaterial color="#ffdf9a" />
            </mesh>
          ))}
        </group>
      ))}

      {take === 0 ? (
        <>
          <Tampa p={[0.35, 0, 1]} giro={frame * 0.008} />
          <Mascote
            pose="cintura"
            cara="maroto"
            frame={f}
            p={[-0.75, 0, -0.5]}
            giro={0.2}
          />
        </>
      ) : null}
      {take === 1 ? (
        <>
          <Tampa p={[0.3, 0, 1.4]} giro={frame * 0.012} />
          <Mascote
            pose="queixo"
            cara="maroto"
            frame={f}
            p={[-0.55, 0, 0]}
            giro={-0.1}
            alt={1.8}
          />
        </>
      ) : null}
      {take === 2 ? (
        <>
          <group
            position={[0.62, 0.85, 0.2]}
            rotation={[Math.PI / 2, 0, 0]}
            scale={0.5 + 0.04 * Math.sin(frame / 6)}
          >
            <Tampa p={[0, 0, 0]} />
          </group>
          {/* a tampa quadrada aparece quando a palavra é dita */}
          <group
            position={[-0.62, 1.95, -0.2]}
            rotation={[0.25, frame * 0.04, 0.2]}
            scale={quadrada}
          >
            <Bloco t={[0.62, 0.62, 0.09]} p={[0, 0, 0]} cor="#ff4d3d" />
          </group>
          <Mascote
            pose="duvida"
            cara="preocupado"
            frame={f}
            p={[-0.3, 0, 0.3]}
            alt={1.75}
          />
        </>
      ) : null}
    </>
  );
};

export const Sala: React.FC<{ frame: number }> = ({ frame }) => {
  const take = frame < 63 ? 0 : frame < 126 ? 1 : 2;
  const f = frame - take * 63;
  return (
    <>
      <color attach="background" args={["#8fd9ff"]} />
      {take === 0 ? (
        <Camera
          frame={f}
          dur={63}
          de={[-2.4, 2.4, 6.8]}
          ate={[-1.0, 2.0, 5.8]}
          alvoDe={[0, 0.9, 0]}
          fov={42}
        />
      ) : null}
      {take === 1 ? (
        <Camera
          frame={f}
          dur={63}
          de={[0.9, 1.5, 4.7]}
          ate={[0.2, 1.65, 3.9]}
          alvoDe={[0, 1.25, 0]}
          fov={40}
        />
      ) : null}
      {take === 2 ? (
        <Camera
          frame={f}
          dur={63}
          de={[0.2, 1.4, 4.6]}
          ate={[0, 2.6, 7.4]}
          alvoDe={[0, 1.3, 0]}
          alvoAte={[0, 1.0, 0]}
          fov={42}
        />
      ) : null}

      <hemisphereLight args={["#eaf6ff", "#8a6a4a", 1.6]} />
      <directionalLight
        position={[3, 5, 4]}
        intensity={1.6}
        color="#fff4dc"
        castShadow
        shadow-mapSize={[2048, 2048]}
        shadow-normalBias={0.02}
      />
      <pointLight
        position={[-1.05, 1.95, 0.8]}
        intensity={4}
        color="#ffd9a0"
        distance={8}
      />
      <pointLight
        position={[1.4, 3.2, -1.4]}
        intensity={4}
        color="#ffd9a0"
        distance={8}
      />

      <Bloco t={[14, 0.2, 10]} p={[0, -0.1, 0]} cor="#c9a06a" traco={0} />
      {/* cidade atrás da janela */}
      {Array.from({ length: 9 }).map((_, i) => (
        <Predio
          key={i}
          x={-6 + i * 1.5}
          z={-6 - (i % 2)}
          l={1.3}
          a={2.4 + random(`n${i}`) * 3}
          cor={["#35598a", "#4a6fa5", "#2c4a75"][i % 3]}
          janela="#e8f6ff"
          apagada="#9cc4e4"
          s={`n${i}`}
        />
      ))}
      {/* esquadrias */}
      {[-2.6, -1.3, 1.3, 2.6].map((x) => (
        <Bloco key={x} t={[0.08, 5, 0.08]} p={[x, 2.5, -2.2]} cor="#2b3550" />
      ))}
      <Bloco t={[10, 0.1, 0.1]} p={[0, 3.1, -2.2]} cor="#2b3550" />
      <Bloco t={[10, 0.6, 0.2]} p={[0, 0.3, -2.2]} cor="#f2f4f8" />

      <Mascote
        pose={take === 0 ? "queixo" : "lampada"}
        cara={take === 0 ? "preocupado" : take === 1 ? "maroto" : "feliz"}
        frame={f}
        p={[0, 0, -0.1]}
        alt={2.1}
      />

      {/* mesa */}
      <Bloco t={[3.2, 0.14, 1.1]} p={[0, 0.82, 0.75]} cor="#b86a2c" />
      <Bloco t={[2.9, 0.75, 0.1]} p={[0, 0.38, 1.1]} cor="#8a4a1e" />
      {/* notebook */}
      <Bloco
        t={[0.6, 0.03, 0.4]}
        p={[0.85, 0.91, 0.75]}
        cor="#9aa3ad"
        r={[0, -0.3, 0]}
      />
      <Bloco
        t={[0.6, 0.38, 0.03]}
        p={[0.91, 1.11, 0.57]}
        cor="#4fc3f0"
        r={[-0.15, -0.3, 0]}
      />
      {/* abajur */}
      <Cilindro raio={0.14} alt={0.05} p={[-1.1, 0.92, 0.6]} cor="#2e3238" />
      <Cilindro
        raio={0.025}
        alt={0.75}
        p={[-1.1, 1.3, 0.6]}
        cor="#8a6a2a"
        traco={0.01}
      />
      <mesh position={[-1.1, 1.72, 0.6]}>
        <coneGeometry args={[0.24, 0.24, 32, 1, true]} />
        <meshBasicMaterial color="#ffc93c" side={2} />
      </mesh>
    </>
  );
};
