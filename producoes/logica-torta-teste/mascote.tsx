// Mascote Lógica Torta (personagem palito 2D) nas cores da referência do dono, desenhado em canvas e posto na cena 3D.
import React, { useMemo } from "react";
import * as THREE from "three";
import { c, TRACO } from "./motor";

export type Pose = "cintura" | "duvida" | "lampada" | "queixo";
export type Cara = "maroto" | "preocupado" | "feliz";

const PELE = c.ink;
const CABELO = "#2a1d14";

function desenha(
  g: CanvasRenderingContext2D,
  pose: Pose,
  cara: Cara,
  t: number,
) {
  g.clearRect(0, 0, 512, 1024);
  g.lineCap = "round";
  g.lineJoin = "round";
  const bob = Math.sin(t * 3.2) * 6;
  const linha = (pts: number[], w: number, cor = TRACO) => {
    g.strokeStyle = cor;
    g.lineWidth = w;
    g.beginPath();
    g.moveTo(pts[0], pts[1]);
    if (pts.length === 6) g.quadraticCurveTo(pts[2], pts[3], pts[4], pts[5]);
    else g.lineTo(pts[2], pts[3]);
    g.stroke();
  };
  const forma = (fill: string, path: () => void, w = 11) => {
    g.beginPath();
    path();
    g.closePath();
    g.fillStyle = fill;
    g.fill();
    g.strokeStyle = TRACO;
    g.lineWidth = w;
    g.stroke();
  };
  const oval = (
    x: number,
    y: number,
    rx: number,
    ry: number,
    fill: string,
    w = 11,
  ) => forma(fill, () => g.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2), w);
  // filete claro por fora do traço, para o palito não sumir no fundo escuro
  const membro = (pts: number[]) => {
    linha(pts, 34, "rgba(255,255,255,.35)");
    linha(pts, 24);
  };

  // pernas e sapatos
  membro([222, 760, 205, 965]);
  membro([290, 760, 312, 965]);
  oval(192, 975, 46, 24, "#16181c", 8);
  oval(326, 975, 46, 24, "#16181c", 8);

  // braços
  const y = bob;
  const luva = (x: number, yy: number) => oval(x, yy, 30, 30, "#16181c", 9);
  const bracos: Record<Pose, [number[], number[]]> = {
    cintura: [
      [196, 545 + y, 70, 640, 176, 728 + y],
      [316, 545 + y, 450, 640, 336, 728 + y],
    ],
    duvida: [
      [196, 545 + y, 130, 680, 45, 560 + y],
      [316, 545 + y, 382, 680, 467, 560 + y],
    ],
    lampada: [
      [196, 545 + y, 70, 640, 176, 728 + y],
      [316, 545 + y, 470, 620, 452, 440 + y],
    ],
    queixo: [
      [196, 545 + y, 90, 690, 200, 710 + y],
      [316, 545 + y, 470, 650, 322, 500 + y],
    ],
  };
  const [esq, dir] = bracos[pose];
  membro(esq);
  if (pose !== "queixo") membro(dir);

  // tronco
  forma("#3d8bf2", () =>
    g.roundRect(180, 480 + y, 152, 300 - y, [66, 66, 40, 40]),
  );
  forma(
    "#5aa0ff",
    () => {
      g.moveTo(204, 488 + y);
      g.lineTo(256, 540 + y);
      g.lineTo(228, 574 + y);
      g.lineTo(196, 508 + y);
    },
    8,
  );
  forma(
    "#5aa0ff",
    () => {
      g.moveTo(308, 488 + y);
      g.lineTo(256, 540 + y);
      g.lineTo(284, 574 + y);
      g.lineTo(316, 508 + y);
    },
    8,
  );
  forma(
    "#1e3a78",
    () => {
      g.moveTo(242, 534 + y);
      g.lineTo(270, 534 + y);
      g.lineTo(284, 672 + y);
      g.lineTo(256, 708 + y);
      g.lineTo(228, 672 + y);
    },
    8,
  );
  forma("#16181c", () => g.rect(182, 726, 148, 30), 7);
  forma("#f5b921", () => g.roundRect(238, 723, 36, 36, 6), 7);

  // cabeça
  const hy = 310 + y;
  oval(256, hy, 188, 176, PELE, 13);
  forma(
    CABELO,
    () => {
      g.moveTo(72, hy + 60);
      g.quadraticCurveTo(38, hy - 90, 120, hy - 150);
      g.lineTo(88, hy - 178);
      g.quadraticCurveTo(150, hy - 196, 190, hy - 184);
      g.quadraticCurveTo(280, hy - 268, 420, hy - 232);
      g.quadraticCurveTo(398, hy - 214, 396, hy - 196);
      g.quadraticCurveTo(472, hy - 140, 448, hy + 14);
      g.quadraticCurveTo(428, hy - 62, 382, hy - 100);
      g.quadraticCurveTo(250, hy - 82, 150, hy - 112);
      g.quadraticCurveTo(112, hy - 70, 116, hy + 26);
      g.quadraticCurveTo(96, hy + 30, 72, hy + 60);
    },
    12,
  );
  linha([200, hy - 176, 280, hy - 226, 380, hy - 214], 10, "#7a5230");

  const pisca = Math.floor(t * 15) % 45 === 20;
  const olho = (x: number, semi: boolean) => {
    if (pisca) return linha([x - 24, hy + 8, x + 24, hy + 8], 11);
    oval(x, hy + 10, 23, semi ? 24 : 33, TRACO, 4);
    g.fillStyle = "#fff";
    g.beginPath();
    g.arc(x + 7, hy + 2, 8, 0, 7);
    g.fill();
    if (semi) {
      g.fillStyle = PELE;
      g.fillRect(x - 34, hy - 30, 68, 34);
      linha([x - 33, hy + 5, x + 30, hy + 1], 10);
    }
  };
  if (cara === "preocupado") {
    olho(184, false);
    olho(330, false);
    linha([146, hy - 34, 216, hy - 62], 16);
    linha([368, hy - 34, 298, hy - 62], 16);
    linha([206, hy + 100, 232, hy + 76, 258, hy + 96], 12);
    linha([258, hy + 96, 284, hy + 116, 310, hy + 90], 12);
    forma(
      "#7cbccb",
      () => {
        g.moveTo(404, hy - 40);
        g.quadraticCurveTo(436, hy + 14, 406, hy + 22);
        g.quadraticCurveTo(376, hy + 14, 404, hy - 40);
      },
      7,
    );
  } else {
    olho(184, cara === "maroto");
    olho(330, false);
    linha([142, hy - 40, 182, hy - 56, 226, hy - 32], 16);
    linha([294, hy - 54, 336, hy - 96, 378, hy - 62], 16);
    if (cara === "feliz") {
      forma(
        "#3a1d1a",
        () => {
          g.moveTo(188, hy + 70);
          g.lineTo(326, hy + 66);
          g.quadraticCurveTo(262, hy + 172, 188, hy + 70);
        },
        11,
      );
    } else {
      linha([190, hy + 80, 268, hy + 134, 334, hy + 68], 13);
      linha([330, hy + 56, 344, hy + 80], 9);
    }
  }

  if (pose === "queixo") membro(dir);
  luva(esq[4], esq[5]);
  if (pose === "lampada") {
    const lx = dir[4];
    const ly = dir[5] - 92;
    const halo = g.createRadialGradient(lx, ly, 10, lx, ly, 120);
    halo.addColorStop(0, "rgba(255,214,120,.95)");
    halo.addColorStop(1, "rgba(255,214,120,0)");
    g.fillStyle = halo;
    g.fillRect(lx - 120, ly - 120, 240, 240);
    oval(lx, ly, 42, 48, "#ffdf8a", 9);
    forma("#9aa3ad", () => g.rect(lx - 22, ly + 44, 44, 34), 8);
    linha([lx - 16, ly + 4, lx, ly - 16, lx + 16, ly + 4], 6, "#b8862b");
  }
  luva(dir[4], dir[5]);
}

export const Mascote: React.FC<{
  pose: Pose;
  cara: Cara;
  frame: number;
  p: [number, number, number];
  alt?: number;
  giro?: number;
}> = ({ pose, cara, frame, p, alt = 2, giro = 0 }) => {
  const { tex, ctx } = useMemo(() => {
    const canvas = document.createElement("canvas");
    canvas.width = 512;
    canvas.height = 1024;
    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 8;
    return { tex, ctx: canvas.getContext("2d")! };
  }, []);
  // animação "em dois" (15 fps)
  desenha(ctx, pose, cara, Math.floor(frame / 2) / 15);
  tex.needsUpdate = true;
  const pulo = Math.max(0, 1 - frame / 8) * 0.07;
  return (
    <group position={p} rotation={[0, giro, 0]}>
      <mesh position={[0, alt / 2 + pulo, 0]} castShadow>
        <planeGeometry args={[alt / 2, alt]} />
        <meshBasicMaterial
          map={tex}
          alphaTest={0.3}
          transparent
          toneMapped={false}
        />
        <meshDepthMaterial
          attach="customDepthMaterial"
          depthPacking={THREE.RGBADepthPacking}
          map={tex}
          alphaTest={0.5}
        />
      </mesh>
    </group>
  );
};
