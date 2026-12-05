import React from "react";
import { AbsoluteFill, staticFile } from "remotion";
import { Audio } from "@remotion/media";
import { Mapa } from "../../design-systems/cfdesigner/efeitos";
import dados from "./mapa.json";

// Mapa. 1080x1920, 30 fps. Material em public/entrada/mapa/ (não versionado): base.mp4, voz.wav.
// Limites: tbrugz/geodata-br (malha do IBGE). Textos são de teste.
const f = (n: string) => staticFile(`entrada/mapa/${n}`);
export const MAPA_FRAMES = 214;

export const MapaDemo: React.FC = () => (
  <AbsoluteFill>
    <Mapa video={f("base.mp4")} dados={dados} titulo={{ linha1: "Direto de", palavra: "Floripa" }} estado="Santa Catarina" cidade="Florianópolis" sai={174} />
    <Audio src={f("voz.wav")} />
  </AbsoluteFill>
);
