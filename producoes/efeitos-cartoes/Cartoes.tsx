import React from "react";
import { AbsoluteFill, staticFile } from "remotion";
import { Audio } from "@remotion/media";
import { Cartoes, ICONES_CARTAO } from "../../design-systems/cfdesigner/efeitos";

// Cartões. 1080x1920, 30 fps. Material em public/entrada/cartoes/ (não versionado): base.mp4, voz.wav
// (versão com fotos: ref.jpg, dir.jpg, con.png).
const f = (n: string) => staticFile(`entrada/cartoes/${n}`);
export const CARTOES_FRAMES = 214;

export const CartoesDemo: React.FC = () => (
  <AbsoluteFill>
    <Cartoes
      video={f("base.mp4")}
      numero="3"
      palavra="coisas"
      cartoes={[
        { nome: "Referência", em: 94, icone: ICONES_CARTAO.imagem },
        { nome: "Direção", em: 121, icone: ICONES_CARTAO.claquete },
        { nome: "Consistência", em: 145, icone: ICONES_CARTAO.ciclo },
      ]}
      entra={54}
      sai={174}
    />
    <Audio src={f("voz.wav")} />
  </AbsoluteFill>
);

// Versão com fotos no lugar dos ícones, aprovada pelo dono em 05/12/2026.
export const CartoesFotosDemo: React.FC = () => (
  <AbsoluteFill>
    <Cartoes
      video={f("base.mp4")}
      numero="3"
      palavra="coisas"
      cartoes={[
        { nome: "Referência", em: 94, imagem: f("ref.jpg"), foco: "45% 50%" },
        { nome: "Direção", em: 121, imagem: f("dir.jpg"), foco: "35% 30%" },
        { nome: "Consistência", em: 145, imagem: f("con.png"), foco: "50% 35%" },
      ]}
      entra={54}
      sai={174}
    />
    <Audio src={f("voz.wav")} />
  </AbsoluteFill>
);
