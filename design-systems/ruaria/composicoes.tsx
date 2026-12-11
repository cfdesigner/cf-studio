import React from "react";
import { Composition, Still } from "remotion";
import { QuadroEtapa1, TEMPLATE_H, TEMPLATE_W, TemplateColagem, TemplateFaixas, TemplatePremium, TemplatePremium2, TemplatePremium3, TemplateVertical, TemplateVerticalNoite, TemplateFaixasNoite, TemplateColagemNoite } from "./components";
import { ETAPA2_FRAMES, TesteEtapa2 } from "./components/TesteEtapa2";

/** Composições de referência da Ruaria. */
export const RuariaComposicoes: React.FC = () => (
  <>
    <Still id="Ruaria-Etapa1" component={QuadroEtapa1} width={1900} height={1100} />
    <Still id="Ruaria-T1-Premium" component={TemplatePremium} width={TEMPLATE_W} height={TEMPLATE_H} />
    <Still id="Ruaria-T1v2-Premium" component={TemplatePremium2} width={TEMPLATE_W} height={TEMPLATE_H} />
    <Still id="Ruaria-T2v3-Noite" component={TemplateVerticalNoite} width={TEMPLATE_W} height={TEMPLATE_H} />
    <Still id="Ruaria-T3v3-Noite" component={TemplateFaixasNoite} width={TEMPLATE_W} height={TEMPLATE_H} />
    <Still id="Ruaria-T4v3-Noite" component={TemplateColagemNoite} width={TEMPLATE_W} height={TEMPLATE_H} />
    <Still id="Ruaria-T1v3-Noite" component={TemplatePremium3} width={TEMPLATE_W} height={TEMPLATE_H} />
    <Still id="Ruaria-T2-Vertical" component={TemplateVertical} width={TEMPLATE_W} height={TEMPLATE_H} />
    <Still id="Ruaria-T3-Faixas" component={TemplateFaixas} width={TEMPLATE_W} height={TEMPLATE_H} />
    <Still id="Ruaria-T4-Colagem" component={TemplateColagem} width={TEMPLATE_W} height={TEMPLATE_H} />
    <Composition id="Ruaria-Etapa2-Teste" component={TesteEtapa2} durationInFrames={ETAPA2_FRAMES} fps={30} width={1080} height={1920} />
  </>
);
