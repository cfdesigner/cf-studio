// Eletroposto CELESC: frases de efeito do vídeo de encerramento (fundo transparente, 1920x1080, 30 fps).
// Um arquivo por bloco do roteiro: todas as frases do bloco, com o tempo relativo ao INÍCIO do bloco.
// Na edição: alinhar o início do arquivo ao tempo inicial do bloco; recortar cada frase e posicionar numa área livre (nunca no rosto).
import React from "react";
import { AbsoluteFill, Easing, interpolate, Sequence, spring, useCurrentFrame } from "remotion";
import "../grafico-frota/fontesLocais";
import { fontFamilies } from "../../../design-systems/certi/tokens";

const FPS = 30;
const s = (seg: number) => Math.round(seg * FPS);
const VERDE = "#50f540";
const F = fontFamilies.sans;
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const SOMBRA = "0 3px 18px rgba(0,0,0,0.55)";

/** Entrada de baixo para cima com mola curta e saída com fade e leve subida. */
const useAnim = (em: number, dur: number, dist = 54) => {
  const f = useCurrentFrame();
  const m = spring({ frame: f - s(em), fps: FPS, config: { damping: 12, stiffness: 150, mass: 0.9 } });
  const ent = interpolate(f, [s(em), s(em + 0.22)], [0, 1], clamp);
  const sai = interpolate(f, [s(dur - 0.4), s(dur)], [1, 0], { ...clamp, easing: Easing.bezier(0, 0, 0.58, 1) });
  const subida = interpolate(f, [s(dur - 0.4), s(dur)], [0, -22], clamp);
  return { y: (1 - m) * dist + subida, op: ent * sai, f };
};
const linha = (f: number, em: number, larg: number) =>
  interpolate(f, [s(em + 0.25), s(em + 0.8)], [0, larg], { ...clamp, easing: Easing.bezier(0.22, 0.61, 0.36, 1) });

const Palco: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <AbsoluteFill style={{ alignItems: "center", justifyContent: "center" }}>{children}</AbsoluteFill>
);

/** Frase única: grande (★, peso da mensagem) ou pequena (apoio, suave). */
const Frase: React.FC<{ texto: string; grande?: boolean; dur: number }> = ({ texto, grande = false, dur }) => {
  const a = useAnim(0, dur);
  const larg = linha(a.f, 0, grande ? 220 : 120);
  return (
    <Palco>
      <div style={{ opacity: a.op, transform: `translateY(${a.y}px)`, display: "flex", flexDirection: "column", alignItems: "center", gap: grande ? 22 : 16 }}>
        <div style={{ fontFamily: F, fontWeight: grande ? 900 : 700, fontSize: grande ? 150 : 62, color: "#fff", letterSpacing: grande ? "0.03em" : "0.06em", textTransform: "uppercase", textAlign: "center", lineHeight: 1.04, maxWidth: grande ? 1560 : 1400, textShadow: SOMBRA }}>{texto}</div>
        <div style={{ width: larg, height: grande ? 6 : 4, borderRadius: 3, background: VERDE, boxShadow: `0 0 18px ${VERDE}99` }} />
      </div>
    </Palco>
  );
};

/** Palavras em sequência na mesma linha: cada uma entra a seu tempo (bounce) e saem todas juntas. */
const Sequencia: React.FC<{ palavras: string[]; passo: number; dur: number }> = ({ palavras, passo, dur }) => {
  const f = useCurrentFrame();
  const sai = interpolate(f, [s(dur - 0.4), s(dur)], [1, 0], clamp);
  const subida = interpolate(f, [s(dur - 0.4), s(dur)], [0, -22], clamp);
  return (
    <Palco>
      <div style={{ display: "flex", alignItems: "center", gap: 26, opacity: sai, transform: `translateY(${subida}px)` }}>
        {palavras.map((p, i) => {
          const m = spring({ frame: f - s(i * passo), fps: FPS, config: { damping: 12, stiffness: 150, mass: 0.9 } });
          const op = interpolate(f, [s(i * passo), s(i * passo + 0.22)], [0, 1], clamp);
          return (
            <React.Fragment key={p}>
              {i > 0 && <div style={{ width: 10, height: 10, borderRadius: 5, background: VERDE, opacity: op, boxShadow: `0 0 12px ${VERDE}` }} />}
              <div style={{ opacity: op, transform: `translateY(${(1 - m) * 46}px)`, fontFamily: F, fontWeight: 800, fontSize: 52, letterSpacing: "0.04em", color: "#fff", textShadow: SOMBRA, textTransform: "uppercase" }}>{p}</div>
            </React.Fragment>
          );
        })}
      </div>
    </Palco>
  );
};

/** Duas linhas empilhadas, a segunda entra logo depois. */
const Pilha: React.FC<{ linhas: string[]; passo: number; dur: number }> = ({ linhas, passo, dur }) => {
  const f = useCurrentFrame();
  const sai = interpolate(f, [s(dur - 0.4), s(dur)], [1, 0], clamp);
  const subida = interpolate(f, [s(dur - 0.4), s(dur)], [0, -22], clamp);
  return (
    <Palco>
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 18, opacity: sai, transform: `translateY(${subida}px)` }}>
        {linhas.map((t, i) => {
          const m = spring({ frame: f - s(i * passo), fps: FPS, config: { damping: 12, stiffness: 150, mass: 0.9 } });
          const op = interpolate(f, [s(i * passo), s(i * passo + 0.22)], [0, 1], clamp);
          return <div key={t} style={{ opacity: op, transform: `translateY(${(1 - m) * 46}px)`, fontFamily: F, fontWeight: 800, fontSize: 70, letterSpacing: "0.05em", color: i === 0 ? "#fff" : VERDE, textShadow: SOMBRA, textTransform: "uppercase" }}>{t}</div>;
        })}
      </div>
    </Palco>
  );
};

type Item =
  | { t: number; tipo: "g" | "p"; texto: string; dur?: number }
  | { t: number; tipo: "seq"; palavras: string[]; passo?: number; dur: number }
  | { t: number; tipo: "pilha"; linhas: string[]; passo?: number; dur: number };

export type Bloco = { id: string; nome: string; t0: number; t1: number; itens: Item[] };

// Tempos em segundos ABSOLUTOS do vídeo de 3:25 (os mesmos do storyboard); o arquivo usa t - t0.
export const BLOCOS: Bloco[] = [
  { id: "AberturaRede", nome: "abertura-e-rede", t0: 0, t1: 55, itens: [
    { t: 6, tipo: "g", texto: "Futuro" },
    { t: 17, tipo: "p", texto: "Infraestrutura real" },
    { t: 30, tipo: "p", texto: "Primeiros eletropostos", dur: 1.9 },
    { t: 32, tipo: "p", texto: "Corredor Elétrico Catarinense" },
    { t: 34, tipo: "g", texto: "Escala" },
    { t: 53.5, tipo: "p", texto: "Energia pelo caminho" },
  ] },
  { id: "Experiencia", nome: "experiencia", t0: 55, t1: 85, itens: [
    { t: 56, tipo: "g", texto: "Não é só instalar" },
    { t: 70, tipo: "p", texto: "Simples", dur: 1.9 },
    { t: 73, tipo: "p", texto: "O cliente" },
    { t: 82.5, tipo: "g", texto: "Juntas" },
  ] },
  { id: "Tarifa", nome: "tarifa", t0: 85, t1: 115, itens: [
    { t: 88, tipo: "p", texto: "Gratuita" },
    { t: 93, tipo: "p", texto: "Sustentável" },
    { t: 98, tipo: "p", texto: "Transição" },
    { t: 110, tipo: "seq", palavras: ["Energia", "Operação", "Aplicativo", "Manutenção"], passo: 1.2, dur: 5.6 },
  ] },
  { id: "Negocio", nome: "negocios", t0: 115, t1: 145, itens: [
    { t: 117, tipo: "g", texto: "Negócio" },
    { t: 123, tipo: "seq", palavras: ["Operação", "Receita", "Parceria", "Regulação"], passo: 1.1, dur: 5.1 },
    { t: 134, tipo: "p", texto: "Rede de parceiros" },
    { t: 141, tipo: "g", texto: "Do laboratório ao mercado", dur: 3.4 },
  ] },
  { id: "Resultados", nome: "resultados", t0: 145, t1: 170, itens: [
    { t: 145, tipo: "g", texto: "Na estrada" },
    { t: 148, tipo: "pilha", linhas: ["Tarifação implantada", "Modelo validado"], passo: 0.9, dur: 3.6 },
    { t: 165, tipo: "g", texto: "Seguir por conta própria", dur: 3.4 },
  ] },
  { id: "FuturoFecho", nome: "futuro-e-fecho", t0: 170, t1: 205, itens: [
    { t: 170, tipo: "g", texto: "De norte a sul", dur: 1.9 },
    { t: 172, tipo: "g", texto: "Do litoral à serra" },
    { t: 177, tipo: "seq", palavras: ["Pessoas", "Cidades", "Oportunidades"], passo: 1.2, dur: 4.6 },
    { t: 183, tipo: "p", texto: "Caminho" },
    { t: 188, tipo: "p", texto: "Inovação" },
    { t: 191, tipo: "g", texto: "É criar as condições", dur: 3.4 },
    { t: 197, tipo: "p", texto: "Em movimento", dur: 3.4 },
  ] },
];

const TAIL = 2; // segundos a mais no fim do arquivo, para a última frase sair inteira
export const framesBloco = (b: Bloco) => s(b.t1 - b.t0 + TAIL);

export const BlocoFrases: React.FC<{ b: Bloco }> = ({ b }) => (
  <AbsoluteFill>
    {b.itens.map((it, i) => {
      const dur = ("dur" in it && it.dur) || (it.tipo === "g" ? 2.6 : 2.2);
      return (
        <Sequence key={i} from={s(it.t - b.t0)} durationInFrames={s(dur) + 1} layout="none">
          {it.tipo === "seq" ? <Sequencia palavras={it.palavras} passo={it.passo ?? 1.1} dur={dur} />
            : it.tipo === "pilha" ? <Pilha linhas={it.linhas} passo={it.passo ?? 0.9} dur={dur} />
            : <Frase texto={it.texto} grande={it.tipo === "g"} dur={dur} />}
        </Sequence>
      );
    })}
  </AbsoluteFill>
);
