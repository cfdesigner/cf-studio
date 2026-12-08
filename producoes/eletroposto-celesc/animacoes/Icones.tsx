// Ícones do Eletroposto CELESC (redesenhados em traço a partir das referências do dono, 08/12/2026).
// Padrão: traço principal branco + acento verde da série. A cor é parâmetro, fácil de trocar (ex.: azul e amarelo institucionais).
import React from "react";

export type NomeIcone = "combustao" | "hibrido" | "plugin" | "eletrico" | "conectividade" | "flexibilidade" | "localizacao" | "confiabilidade";

/** Raio em formato de polígono (contorno), centrado em (cx, cy). */
export const raio = (cx: number, cy: number, k = 1) =>
  [[3, -16], [-10, 4], [-1, 4], [-4, 18], [10, -6], [1, -6]].map(([x, y]) => `${cx + x * k},${cy + y * k}`).join(" ");

const Bomba: React.FC<{ ox?: number; sc?: number; mangueira?: boolean; base?: number }> = ({ ox = 0, sc = 1, mangueira = true, base = 46 }) => (
  <g transform={`translate(${ox} 0) scale(${sc})`}>
    <rect x={14} y={8} width={26} height={44} rx={3} />
    <rect x={20} y={14} width={14} height={12} rx={1.5} />
    <path d={`M8 52H${base}`} />
    {mangueira && <path d="M40 20h5q5 0 5 5v18q0 4 4 4t4-4V28l-4-6" />}
  </g>
);

export const Icone: React.FC<{ nome: NomeIcone; size?: number; cor?: string; acento?: string; peso?: number }> = ({ nome, size = 160, cor = "#fff", acento = "#50f540", peso = 2.6 }) => {
  let corpo: React.ReactNode = null;
  switch (nome) {
    case "combustao":
      corpo = <g stroke={cor}><Bomba /></g>;
      break;
    case "hibrido":
      corpo = (
        <>
          <g stroke={cor}><Bomba ox={-4} sc={0.85} mangueira={false} base={38} /></g>
          <g stroke={acento}>
            <rect x={34} y={32} width={26} height={20} rx={2} />
            <rect x={38} y={28} width={5} height={4} />
            <rect x={51} y={28} width={5} height={4} />
            <path d="M38 42h6M41 39v6M51 42h6" />
          </g>
        </>
      );
      break;
    case "plugin":
      corpo = (
        <>
          <g stroke={cor}><Bomba ox={-4} sc={0.85} mangueira={false} base={38} /></g>
          <g stroke={acento}>
            <rect x={31} y={14} width={20} height={38} rx={3} />
            <polygon points={raio(41, 33, 0.62)} />
            <path d="M51 30h4M55 24h10v7a5 5 0 0 1-10 0zM58 18v6M62 18v6" />
            <path d="M29 52H64" />
          </g>
        </>
      );
      break;
    case "eletrico":
      corpo = (
        <g stroke={acento}>
          <rect x={12} y={10} width={30} height={42} rx={3} />
          <polygon points={raio(27, 31, 0.8)} />
          <path d="M6 52H62" />
          <path d="M42 26h5q5 0 5 5v10q0 4 4 4t4-4V32" />
          <path d="M52 18v6M60 18v6" />
        </g>
      );
      break;
    case "conectividade":
      corpo = (
        <g stroke={acento}>
          <rect x={14} y={6} width={26} height={48} rx={4} />
          <path d="M22 46h10" />
          <path d="M46 26a8 8 0 0 1 0 12M52 21a15 15 0 0 1 0 22" />
        </g>
      );
      break;
    case "flexibilidade":
      corpo = (
        <g stroke={acento}>
          <path d="M23 4v14M41 4v14" />
          <path d="M14 18h36v8a18 18 0 0 1-36 0z" />
          <path d="M32 44v16" />
        </g>
      );
      break;
    case "localizacao":
      corpo = (
        <g stroke={acento}>
          <path d="M32 60S12 40 12 26a20 20 0 0 1 40 0C52 40 32 60 32 60z" />
          <circle cx={32} cy={26} r={7} />
        </g>
      );
      break;
    case "confiabilidade":
      corpo = (
        <g stroke={acento}>
          <path d="M32 5 54 13v19c0 13-10 22-22 27C20 54 10 45 10 32V13z" />
          <polygon points={raio(32, 32, 0.95)} />
        </g>
      );
      break;
  }
  return (
    <svg width={size} height={size} viewBox="0 0 66 66" fill="none" strokeWidth={peso} strokeLinecap="round" strokeLinejoin="round">
      {corpo}
    </svg>
  );
};
