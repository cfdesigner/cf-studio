import React from "react";
import { AbsoluteFill, OffthreadVideo, staticFile } from "remotion";
import { Holofote, TituloGigante } from "../../design-systems/cfdesigner/efeitos";
import { TituloScript } from "../../design-systems/cfdesigner/components/TituloScript";
import { colors } from "../../design-systems/cfdesigner/tokens";

// Prévia (só imagem) de 3 aplicações para "sempre observando". Material em public/entrada/c04/:
// prev-sempre.mp4 (a partir de 14,3 s) e pessoa-prev/ (um recorte de 15,0 s repetido; só serve para o quadro 21).
const f = (n: string) => staticFile(`entrada/c04/${n}`);
export const PREV_FRAMES = 90;

export const PrevSempre: React.FC<{ v: 1 | 2 | 3 }> = ({ v }) => {
  if (v === 2)
    return (
      <Holofote
        video={f("prev-sempre.mp4")}
        pessoa="entrada/c04/pessoa-prev"
        quadros={60}
        entra={4}
        fundoPct={25}
        linhas={[[{ texto: "SEMPRE", tamanho: 150 }], [{ texto: "OBSERVANDO", tamanho: 205, cor: colors.cinema.amber }]]}
      />
    );
  if (v === 3)
    return (
      <TituloGigante
        video={f("prev-sempre.mp4")}
        pessoa="entrada/c04/pessoa-prev"
        quadros={60}
        atras={{ texto: "SEMPRE", entra: 6, tamanho: 380, topo: 150 }}
        frente={{ texto: "OBSERVANDO", entra: 12, tamanho: 235, topo: 1200 }}
        sai={80}
      />
    );
  return (
    <AbsoluteFill>
      <OffthreadVideo muted src={f("prev-sempre.mp4")} />
      <AbsoluteFill style={{ background: "linear-gradient(180deg,rgba(11,12,14,.82) 0%,rgba(11,12,14,.55) 20%,rgba(11,12,14,0) 36%)" }} />
      <AbsoluteFill style={{ alignItems: "center", paddingTop: 90 }}>
        <TituloScript linha1="sempre" palavra="observando" tamanho={118} />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
