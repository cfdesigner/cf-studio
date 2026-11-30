// Vídeo final da transformação do ep. 05: morph discreto (8 s, mudo) + fecho do CFDesigner (2,5 s).
// O áudio (música + efeitos) é mixado depois com ffmpeg (veja montar_final.sh). Vídeo base em public/entrada/ep05/morph.mp4.
import React from "react";
import { AbsoluteFill, interpolate, OffthreadVideo, Sequence, staticFile, useCurrentFrame } from "remotion";
import { LogoOutro } from "../../../design-systems/cfdesigner";

export const EP05_FINAL_FRAMES = 252; // 8 s de vídeo + 2,5 s de fecho, a 24 fps
const VIDEO = 192;

export const Ep05Final: React.FC = () => {
  const f = useCurrentFrame();
  const sai = interpolate(f, [VIDEO - 12, VIDEO], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <AbsoluteFill style={{ background: "#0b0c0e" }}>
      <Sequence from={0} durationInFrames={VIDEO}>
        <AbsoluteFill style={{ opacity: sai }}>
          <OffthreadVideo src={staticFile("entrada/ep05/morph.mp4")} muted style={{ width: 1080, height: 1920, objectFit: "cover" }} />
        </AbsoluteFill>
      </Sequence>
      <Sequence from={VIDEO} durationInFrames={EP05_FINAL_FRAMES - VIDEO}>
        <LogoOutro durationInFrames={EP05_FINAL_FRAMES - VIDEO} />
      </Sequence>
    </AbsoluteFill>
  );
};
