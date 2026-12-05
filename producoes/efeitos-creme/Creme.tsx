import React from "react";
import { AbsoluteFill, staticFile } from "remotion";
import { Audio } from "@remotion/media";
import { CartaoCreme } from "../../design-systems/cfdesigner/efeitos";

// Cartão creme. 1080x1920, 30 fps. Material em public/entrada/creme/ (não versionado):
// base.mp4, voz.wav, pessoa/001.png... (recorte do vídeo inteiro).
const f = (n: string) => staticFile(`entrada/creme/${n}`);
export const CREME_FRAMES = 214;

const TITULOS = [
  { de: 10, linha1: "Para criar um", prefixo: "bom", palavra: "vídeo" },
  { de: 45, linha1: "Você precisa de", prefixo: "três", palavra: "coisas" },
];
const FALA: [string, number, number][] = [
  ["Para", 0, 8], ["criar", 8, 16], ["um", 16, 20], ["bom", 20, 30], ["vídeo,", 30, 44], ["você", 44, 48], ["precisa", 48, 60], ["de", 60, 63], ["três", 63, 72], ["coisas,", 72, 92], ["referência,", 94, 121], ["direção", 121, 141], ["e", 141, 145], ["consistência", 145, 174],
];
const CAPTIONS = FALA.map(([text, de, ate]) => ({ text: ` ${text}`, startMs: (de / 30) * 1000, endMs: (ate / 30) * 1000, timestampMs: null, confidence: null }));

export const CartaoCremeDemo: React.FC = () => (
  <AbsoluteFill>
    <CartaoCreme video={f("base.mp4")} pessoa="entrada/creme/pessoa" quadros={CREME_FRAMES} titulos={TITULOS} captions={CAPTIONS} sai={174} />
    <Audio src={f("voz.wav")} />
  </AbsoluteFill>
);
