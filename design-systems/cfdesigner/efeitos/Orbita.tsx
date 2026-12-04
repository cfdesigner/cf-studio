import React from "react";
import { AbsoluteFill, Easing, Img, OffthreadVideo, Sequence, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
// onde o primeiro cartão nasce (entre as mãos), na base 1080x1920
const NAS_MAOS_PADRAO = { x: 385, y: 990 };

// órbita 1: um anel só, organizado (8 cartões)
const ANEL = [{ cx: 405, cy: 1080, rx: 345, ry: 155, larg: 238, vel: 70, fase: 90, soAtras: false, qtd: 8 }];
// órbita 2: três alturas: ombros (só atrás da pessoa, nunca no rosto), cintura e pernas (4 + 5 + 4 cartões)
const SOLTAS = [
  { cx: 470, cy: 690, rx: 420, ry: 55, larg: 215, vel: -38, fase: 20, soAtras: true, qtd: 4 },
  { cx: 420, cy: 1100, rx: 355, ry: 120, larg: 270, vel: 58, fase: 90, soAtras: false, qtd: 5 },
  { cx: 450, cy: 1510, rx: 380, ry: 95, larg: 240, vel: -46, fase: 55, soAtras: false, qtd: 4 },
];
// variação fixa por cartão ("aleatório" que não muda de um render para outro): -1 a 1
const acaso = (n: number) => 2 * (((Math.sin(n * 91.7) * 43758.5453) % 1 + 1) % 1) - 1;

export type OrbitaProps = {
  /** Vídeo da pessoa de corpo inteiro, 9:16. O áudio é do chamador. */
  video: string;
  /** Pasta em public/ com o recorte 001.png, 002.png... no MESMO fps da composição. */
  pessoa: string;
  quadros: number;
  /** URLs dos vídeos dos cartões (cerca de 6,5 s cada): 8 no anel; 13 na solta (4 ombros, 5 cintura, 4 pernas). */
  clipes: string[];
  /** false = órbita 1 (um anel); true = órbita 2 (solta, três alturas). */
  solta?: boolean;
  /** Índice do cartão que nasce entre as mãos (na solta, use um da fileira da cintura). */
  primeiro?: number;
  /** Segundos em que o primeiro cartão nasce, voa para a órbita, os outros entram e todos saem. */
  tempos?: { nasce: number; voa: number; resto: number; sai: number };
  nasMaos?: { x: number; y: number };
  /** Desenhado atrás da pessoa e dos cartões (ex.: título). */
  children?: React.ReactNode;
};

/** Cartões de vídeo girando em volta da pessoa, passando na frente e atrás do corpo, nunca no rosto. Aprovado pelo dono em 04/12/2026. */
export const Orbita: React.FC<OrbitaProps> = ({
  video,
  pessoa,
  quadros,
  clipes,
  solta = false,
  primeiro: iPrimeiro = solta ? 4 : 0,
  tempos = { nasce: 0.65, voa: 1.75, resto: 1.95, sai: 6.4 },
  nasMaos: NAS_MAOS = NAS_MAOS_PADRAO,
  children,
}) => {
  const filas = solta ? SOLTAS : ANEL;
  const CARTOES = filas
    .flatMap((fila, a) => Array.from({ length: fila.qtd }, (_, j) => ({ fila, a, ang: fila.fase + (j * 360) / fila.qtd })))
    .map((c, i) => ({ ...c, src: clipes[i % clipes.length] }));
  const varia = solta ? 1 : 0;
  const fr = useCurrentFrame();
  const { fps, width } = useVideoConfig();
  const t = fr / fps;
  const mola = (de: number) => spring({ frame: fr - de * fps, fps, config: { damping: 11, stiffness: 170, mass: 0.8 } });

  const cartoes = CARTOES.map(({ fila, a, src, ang: ang0 }, i) => {
    const primeiro = i === iPrimeiro; // nasce entre as mãos
    const entra = primeiro ? tempos.nasce : tempos.resto + (solta ? ((i * 7) % CARTOES.length) * 0.05 : Math.max(0, i - 1) * 0.08);
    const sai = tempos.sai + (solta ? ((i * 5) % CARTOES.length) * 0.03 : i * 0.06);
    if (t < entra || t >= sai + 0.2) return null;
    const ang = ((ang0 - fila.vel * (t - tempos.resto - 0.15) + acaso(i + 1) * 12 * varia) * Math.PI) / 180;
    const larg = fila.larg * (1 + acaso(i + 20) * 0.09 * varia);
    const alt = larg * 1.45;
    const balanco = Math.sin(t * 1.4 + i * 2.3) * 9 * varia;
    const orb = {
      x: fila.cx + fila.rx * Math.cos(ang),
      y: fila.cy + fila.ry * Math.sin(ang) + acaso(i + 40) * 55 * varia + balanco,
    };
    const z = Math.sin(ang);
    const voo = primeiro ? interpolate(t, [tempos.voa, tempos.voa + 0.5], [0, 1], { ...clamp, easing: Easing.inOut(Easing.cubic) }) : 1;
    const x = NAS_MAOS.x + (orb.x - NAS_MAOS.x) * voo;
    const y = NAS_MAOS.y + (orb.y - NAS_MAOS.y) * voo;
    const frente = voo < 1 || (!fila.soAtras && z > 0);
    const fora = t - sai;
    const quique = fora < 0 ? 0.55 + 0.45 * mola(entra) : interpolate(fora, [0, 0.1, 0.2], [1, 1.08, 0.5], clamp);
    const escala = (1 + ((solta ? 0.93 + 0.15 * z : 0.9 + 0.2 * z) - 1) * voo) * quique;
    const opacidade = interpolate(t - entra, [0, 0.13], [0, 1], clamp) * interpolate(fora, [0.1, 0.2], [1, 0], clamp);
    return {
      frente,
      ordem: voo < 1 ? 9 : a * 0.01 + z,
      el: (
        <div
          key={i}
          style={{
            position: "absolute", left: x - larg / 2, top: y - alt / 2, width: larg, height: alt, padding: 8, boxSizing: "border-box",
            borderRadius: 26, border: "2px solid rgba(217,164,65,.7)",
            background: "linear-gradient(135deg,rgba(11,12,14,.65),rgba(217,164,65,.28))",
            boxShadow: "0 30px 50px -18px rgba(0,0,0,.65)", opacity: opacidade,
            filter: `brightness(${frente ? 1 : solta ? 0.78 + 0.1 * z : 1 + 0.3 * z})`,
            transform: `scale(${escala}) rotate(${acaso(i + 60) * 5 * voo * varia}deg) perspective(1200px) rotateY(${-Math.cos(ang) * 28 * voo}deg)`,
          }}
        >
          <div style={{ width: "100%", height: "100%", borderRadius: 19, overflow: "hidden" }}>
            <Sequence from={Math.round(entra * fps)} layout="none">
              <OffthreadVideo muted src={src} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
            </Sequence>
          </div>
        </div>
      ),
    };
  }).filter((c) => c !== null);
  cartoes.sort((a, b) => a.ordem - b.ordem);

  const escuro = interpolate(t, [tempos.nasce - 0.15, tempos.nasce + 0.35, tempos.sai + 0.95, tempos.sai + 1.3], [0, 1, 1, 0], clamp);
  const n = String(Math.min(fr + 1, quadros)).padStart(3, "0");

  return (
    <AbsoluteFill>
      <OffthreadVideo muted src={video} />
      <AbsoluteFill style={{ opacity: escuro, background: "radial-gradient(ellipse 80% 55% at 36% 52%,rgba(217,164,65,.16),rgba(11,12,14,.72) 100%)" }} />
      {children}
      <AbsoluteFill style={{ width: 1080, height: 1920, transform: `scale(${width / 1080})`, transformOrigin: "0 0" }}>
        {cartoes.filter((c) => !c.frente).map((c) => c.el)}
        <Img src={staticFile(`${pessoa}/${n}.png`)} style={{ position: "absolute", width: 1080, height: 1920 }} />
        {cartoes.filter((c) => c.frente).map((c) => c.el)}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
