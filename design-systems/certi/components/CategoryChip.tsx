import React from "react";
import { colors, radius, type Accent } from "../tokens";
import { text, type BaseProps } from "./shared";

export type CategoryChipProps = BaseProps & {
  /** Cor da borda ou do preenchimento da categoria. */
  accent: Accent;
  /** Use solid quando o chip acompanha a faixa de acento de um cartão. */
  appearance?: "outline" | "solid";
  children: React.ReactNode;
};

/** Etiqueta de competência. Em solid, o fundo usa exatamente o acento da categoria. */
export const CategoryChip: React.FC<CategoryChipProps> = ({
  accent,
  appearance = "outline",
  scale = 1,
  style,
  children,
}) => (
  <div
    style={{
      ...text("bodySm", scale),
      display: "inline-flex",
      alignItems: "center",
      height: 52 * scale,
      padding: `0 ${22 * scale}px`,
      borderRadius: radius.sm * scale,
      border: `${2 * scale}px solid ${colors[accent]}`,
      background: appearance === "solid" ? colors[accent] : colors.surface,
      color: appearance === "solid" ? colors.surface : colors.inkMuted,
      fontWeight: appearance === "solid" ? 800 : undefined,
      whiteSpace: "nowrap",
      ...style,
    }}
  >
    {children}
  </div>
);
