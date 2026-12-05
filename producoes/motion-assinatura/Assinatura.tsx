import React from "react";
import { Assinatura } from "../../design-systems/cfdesigner/motion";

// Motion graphics "assinatura". 1080x1920, 30 fps, 3 s.
export const ASSINATURA_FRAMES = 90;

export const AssinaturaDemo: React.FC<{ versao?: "preto" | "creme" }> = ({ versao }) => <Assinatura versao={versao} />;
