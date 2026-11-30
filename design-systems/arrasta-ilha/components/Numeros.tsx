import React from "react";
import { AbsoluteFill, Easing, Img, interpolate, useCurrentFrame } from "remotion";
import "../fonts";
import fotoNumeros from "../assets/aplicacoes/domingueira-foto.jpg";
import { colors, engrossar, entrelinha, fontFamilies } from "../tokens";
import { batida, clamp, firme } from "../movimento";

// NÚMEROS, HORAS E CONTAGENS (vídeo, 9:16). Zenzero gigante em laranja vivo, apoio em Carlito branco pequeno, sobre a imagem do vídeo
// com um gradiente escuro suave embaixo. Textos por props; zona dos ~24% de baixo livre (botões do Reels). Nunca ponto final.

const zen = (tam: number, cor: string): React.CSSProperties => ({
  fontFamily: fontFamilies.display,
  textTransform: "uppercase",
  fontSize: tam,
  lineHeight: entrelinha.titulo,
  color: cor,
  WebkitTextStroke: `${tam * engrossar.padrao}px ${cor}`,
  paintOrder: "stroke fill",
});
const apoio = (tam: number): React.CSSProperties => ({ fontFamily: fontFamilies.texto, fontWeight: 700, fontSize: tam, lineHeight: 1, color: "#ffffff" });
const sombra = "0 5px 26px rgba(0,0,0,.6)";

/** Rótulo em várias linhas: "|" quebra a linha (regra do dono: o complemento, como "em Florianópolis" ou "na UFSC", vai SEMPRE em outra linha). */
const Linhas: React.FC<{ texto: string; tam: number; style?: React.CSSProperties }> = ({ texto, tam, style }) => (
  <div style={{ ...style }}>
    {texto.split("|").map((l, i) => (
      <div key={i} style={{ ...apoio(tam), marginTop: i === 0 ? 0 : 6 }}>
        {l.trim()}
      </div>
    ))}
  </div>
);

/** Fundo de teste: a foto do grupo (em produção, o vídeo do chamador) com o gradiente escuro embaixo. */
export const FundoNumeros: React.FC<{ escuro?: number }> = ({ escuro = 0.7 }) => (
  <AbsoluteFill style={{ background: "#0b1220" }}>
    <Img src={fotoNumeros} style={{ position: "absolute", left: -300, top: 0, width: 1932, height: 1920, objectFit: "cover", objectPosition: "42% 50%" }} />
    <AbsoluteFill style={{ background: `linear-gradient(to bottom, rgba(0,0,0,0) 30%, rgba(0,0,0,${escuro}) 100%)` }} />
  </AbsoluteFill>
);

const Zona: React.FC<{ children: React.ReactNode; baixo?: number }> = ({ children, baixo = 0.26 }) => (
  <AbsoluteFill style={{ justifyContent: "flex-end", alignItems: "center", paddingBottom: 1920 * baixo }}>{children}</AbsoluteFill>
);

/** 1. NÚMERO: conta de 0 até o valor, desacelerando; ao chegar, dá uma pulsada e o rótulo aparece. Ex.: 25 "anos de maracatu". */
export const NumeroContado: React.FC<{ valor?: number; sufixo?: string; antes?: string; rotulo?: string; fundo?: boolean }> = ({
  valor = 25,
  sufixo = "",
  antes = "são",
  rotulo = "anos de maracatu|em Florianópolis",
  fundo = true,
}) => {
  const f = useCurrentFrame();
  const t = interpolate(f, [6, 50], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  const n = Math.round(valor * t);
  const chegou = interpolate(f, [50, 56, 66], [0, 1, 0], clamp);
  const escala = 1 + 0.07 * chegou;
  const entra = firme(interpolate(f, [0, 12], [0, 1], clamp));
  const rot = firme(interpolate(f, [52, 70], [0, 1], clamp));
  return (
    <AbsoluteFill>
      {fundo && <FundoNumeros />}
      <Zona>
        <div style={{ textAlign: "center", textShadow: sombra, opacity: entra }}>
          <div style={{ ...apoio(58), opacity: entra, transform: `translateY(${(1 - entra) * 20}px)` }}>{antes}</div>
          <div style={{ ...zen(440, colors.laranjaVivo), transform: `scale(${escala})`, fontVariantNumeric: "tabular-nums" }}>
            {n}
            {sufixo}
          </div>
          <Linhas texto={rotulo} tam={62} style={{ marginTop: -14, opacity: rot, transform: `translateY(${(1 - rot) * 24}px)` }} />
        </div>
      </Zona>
    </AbsoluteFill>
  );
};

/** 2. HORA: um relógio desenha o contorno, os ponteiros giram até a hora e o horário aparece grande. Ex.: domingo, 15h. */
export const HoraRelogio: React.FC<{ hora?: number; minuto?: number; texto?: string; antes?: string; rotulo?: string; fundo?: boolean }> = ({
  hora = 15,
  minuto = 0,
  texto = "15h",
  antes = "domingo",
  rotulo = "Espaço Aruanda|na UFSC",
  fundo = true,
}) => {
  const f = useCurrentFrame();
  const R = 150;
  const aro = firme(interpolate(f, [2, 26], [0, 1], clamp));
  const giro = firme(interpolate(f, [10, 50], [0, 1], clamp));
  const angMin = giro * (360 * 2 + minuto * 6);
  const angHora = giro * (((hora % 12) + minuto / 60) * 30 + 360);
  const txt = batida(interpolate(f, [44, 62], [0, 1], clamp));
  const rot = firme(interpolate(f, [60, 78], [0, 1], clamp));
  const circ = 2 * Math.PI * R;
  return (
    <AbsoluteFill>
      {fundo && <FundoNumeros />}
      <Zona>
        <div style={{ textAlign: "center", textShadow: sombra, display: "grid", justifyItems: "center", gap: 0 }}>
          <svg width={340} height={340} viewBox="-170 -170 340 340" style={{ opacity: Math.min(1, aro * 2) }}>
            <circle r={R} fill="rgba(0,0,0,0.25)" stroke={colors.laranjaVivo} strokeWidth={10} strokeDasharray={circ} strokeDashoffset={circ * (1 - aro)} transform="rotate(-90)" strokeLinecap="round" />
            {Array.from({ length: 12 }, (_, i) => (
              <line key={i} x1={0} y1={-R + 20} x2={0} y2={-R + (i % 3 === 0 ? 44 : 32)} stroke="#ffffff" strokeWidth={i % 3 === 0 ? 8 : 5} strokeLinecap="round" transform={`rotate(${i * 30})`} />
            ))}
            <line x1={0} y1={14} x2={0} y2={-R + 64} stroke="#ffffff" strokeWidth={9} strokeLinecap="round" transform={`rotate(${angMin})`} />
            <line x1={0} y1={12} x2={0} y2={-R + 96} stroke={colors.laranjaVivo} strokeWidth={14} strokeLinecap="round" transform={`rotate(${angHora})`} />
            <circle r={13} fill={colors.laranjaVivo} />
          </svg>
          <div style={{ ...apoio(58), opacity: txt, marginTop: 6 }}>{antes}</div>
          <div style={{ ...zen(330, colors.laranjaVivo), opacity: txt, transform: `translateY(${(1 - txt) * 80}px)`, marginTop: 4 }}>{texto}</div>
          <Linhas texto={rotulo} tam={56} style={{ marginTop: -22, opacity: rot, transform: `translateY(${(1 - rot) * 20}px)` }} />
        </div>
      </Zona>
    </AbsoluteFill>
  );
};

/** 3. CONTAGEM: "faltam" + número que desce (3, 2, 1) com a batida a cada segundo e, no fim, o aviso ("hoje"). */
export const ContagemRegressiva: React.FC<{ de?: number; unidade?: string; final?: string; rotulo?: string; fundo?: boolean }> = ({
  de = 3,
  unidade = "dias",
  final = "hoje",
  rotulo = "ensaio aberto|às 15h",
  fundo = true,
}) => {
  const f = useCurrentFrame();
  const passo = 28; // quadros por número
  const i = Math.min(de, Math.floor(f / passo));
  const valor = de - i;
  const local = f - i * passo;
  const acabou = i >= de;
  const pop = batida(interpolate(local, [0, 14], [0, 1], clamp));
  const sai = interpolate(local, [passo - 6, passo], [1, 0], acabou ? { ...clamp } : clamp);
  const un = valor === 1 ? unidade.replace(/s$/, "") : unidade;
  const rot = firme(interpolate(f, [de * passo + 6, de * passo + 24], [0, 1], clamp));
  return (
    <AbsoluteFill>
      {fundo && <FundoNumeros />}
      <Zona>
        <div style={{ textAlign: "center", textShadow: sombra, display: "grid", justifyItems: "center" }}>
          {!acabou && <div style={{ ...apoio(62) }}>{valor === 1 ? "falta" : "faltam"}</div>}
          <div style={{ ...zen(acabou ? 330 : 480, colors.laranjaVivo), opacity: acabou ? pop : pop * (i < de - 1 ? sai : 1), transform: `scale(${0.6 + 0.4 * pop})`, marginTop: 4 }}>{acabou ? final : valor}</div>
          {!acabou && <div style={{ ...zen(120, "#ffffff"), opacity: pop, marginTop: -4 }}>{un}</div>}
          {acabou && <Linhas texto={rotulo} tam={62} style={{ opacity: rot, marginTop: -18, transform: `translateY(${(1 - rot) * 20}px)` }} />}
        </div>
      </Zona>
    </AbsoluteFill>
  );
};
