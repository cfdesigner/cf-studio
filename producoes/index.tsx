import React from "react";
import { Composition, Still } from "remotion";
import { ANIMACOES, framesDe } from "./eletroposto-celesc/animacoes/Animacoes";
import { MAPA_ESTACOES_FRAMES, MapaEstacoes } from "./eletroposto-celesc/mapa-estacoes/MapaEstacoes";
import { GRAFICO_FROTA_FRAMES, GraficoFrota, GraficoFrotaAlpha } from "./eletroposto-celesc/grafico-frota/GraficoFrota";
import { CarrosselImpacto } from "./carrossel-video-ia/CarrosselImpacto";
import { CarrosselGeradores3 } from "./carrossel-video-ia/CarrosselGeradores3";
import { CarrosselClaudeCode, CARROSSEL_H, CARROSSEL_W } from "./carrossel-video-ia/CarrosselClaudeCode";
import { TESTE_BUEIRO_FRAMES, TesteBueiro } from "./logica-torta-teste/TesteBueiro";
import { C02_FRAMES, C02Legendas } from "./c02-legendas/C02Legendas";
import { C02_BROLL_FRAMES, C02Broll } from "./c02-broll/C02Broll";
import { C02Cena1Teste } from "./c02-broll/TextoAtras";
import { HYPER_FRAMES, HyperRealist, TextoSozinho } from "./hyper-realist/HyperRealist";
import { NASCE_FRAMES, UmVideoNasceAqui } from "./um-video-nasce-aqui/UmVideoNasceAqui";
import { CERTI_NEWS_FRAMES, CertiNews } from "./certi-news/CertiNews";
import { VideoTiagoLemos, calculaMetadados, type Edicao } from "../design-systems/tiago-lemos-01";
import c02TiagoEdicao from "./c02-tiago/edicao.json";
import { EP05_FINAL_FRAMES, Ep05Final } from "./serie-conteudos-cfdesigner/ep05-ia-vs-tradicional/Ep05Final";
import { EP05_TRANSF_FRAMES, Ep05Transformacao } from "./serie-conteudos-cfdesigner/ep05-ia-vs-tradicional/Ep05Transformacao";
import { EP04_FRAMES, Ep04MesmaCena } from "./serie-conteudos-cfdesigner/ep04-mesma-cena/Ep04MesmaCena";
import { EP04_SOM_FRAMES, EP04_TEXTO_FRAMES, Ep04Convite, Ep04Gancho, Ep04SomTeste } from "./serie-conteudos-cfdesigner/ep04-mesma-cena/Ep04SomTeste";

import { EFEITOS_REEL_01_FRAMES, EfeitosReel01 } from "./efeitos-reel-01/EfeitosReel01";

import { ORBITA_FRAMES, Orbita } from "./efeitos-orbita/Orbita";
import { C04_FRAMES, C04Ideias } from "./c04-ideias/C04Ideias";
import { PREV_FRAMES, PrevSempre } from "./c04-ideias/PrevSempre";

import { TITULO_FRAMES, TituloGigante } from "./efeitos-titulo/TituloGigante";

import { LINHA_FRAMES, LinhaDoTempo } from "./efeitos-linha/LinhaDoTempo";
import { LINHA2_FRAMES, LinhaEditor } from "./efeitos-linha/LinhaEditor";
import { WIDGETS_FRAMES, Widgets } from "./efeitos-widgets/Widgets";
import { DOC_FRAMES, DocumentarioDemo } from "./efeitos-documentario/Documentario";
import { PAPEL_FRAMES, PapelariaDemo } from "./efeitos-papelaria/Papelaria";
import { TELAS_FRAMES, Telas } from "./efeitos-telas/Telas";
import { INTERFACE_FRAMES, Interface } from "./efeitos-interface/Interface";
import { LARANJA_FRAMES, TituloLaranjaDemo } from "./efeitos-titulo-laranja/TituloLaranja";
import { MOLDURA_FRAMES, MolduraDemo } from "./efeitos-moldura/Moldura";
import { CREME_FRAMES, CartaoCremeDemo } from "./efeitos-creme/Creme";
import { MAPA_FRAMES, MapaDemo } from "./efeitos-mapa/Mapa";
import { CAPITULO_FRAMES, CapituloDemo } from "./motion-capitulo/Capitulo";
import { FRASE_FRAMES, FraseDemo } from "./motion-frase/Frase";
import { NUMERO_FRAMES, NumeroDemo } from "./motion-numero/Numero";
import { ASSINATURA_FRAMES, AssinaturaDemo } from "./motion-assinatura/Assinatura";
import { GRAFICO_FRAMES, GraficoDemo } from "./motion-grafico/Grafico";
import { PASSOS_FRAMES, PassosDemo } from "./motion-passos/Passos";
import { RANKING_FRAMES, RankingDemo } from "./motion-ranking/Ranking";
import { COMPARACAO_FRAMES, ComparacaoDemo } from "./motion-comparacao/Comparacao";
import { PROMPT_FRAMES, PromptDemo } from "./motion-prompt/Prompt";
import { COLAGEM_FRAMES, ColagemDemo } from "./motion-colagem/Colagem";
import { BARRA_FRAMES, BarraDemo } from "./efeitos-barra/Barra";
import { CARTOES_FRAMES, CartoesDemo, CartoesFotosDemo } from "./efeitos-cartoes/Cartoes";
import { TESTE_THREE_FRAMES, TesteThree } from "./teste-threejs/TesteThree";

/**
 * Registro das produções (vídeos e peças de verdade).
 * Convenção: uma pasta por produção em producoes/<nome>/, com uma composição que usa UM design system.
 * Registre cada <Composition> aqui. Veja a skill producao-de-video.
 */
export const Producoes: React.FC = () => (
  <>
    <Composition id="MotionColagemPreto" component={ColagemDemo} defaultProps={{ versao: "preto" as const }} durationInFrames={COLAGEM_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="MotionColagemCreme" component={ColagemDemo} defaultProps={{ versao: "creme" as const }} durationInFrames={COLAGEM_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="MotionPromptPreto" component={PromptDemo} defaultProps={{ versao: "preto" as const }} durationInFrames={PROMPT_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="MotionPromptCreme" component={PromptDemo} defaultProps={{ versao: "creme" as const }} durationInFrames={PROMPT_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="MotionComparacaoPreto" component={ComparacaoDemo} defaultProps={{ versao: "preto" as const }} durationInFrames={COMPARACAO_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="MotionComparacaoCreme" component={ComparacaoDemo} defaultProps={{ versao: "creme" as const }} durationInFrames={COMPARACAO_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="MotionRankingPreto" component={RankingDemo} defaultProps={{ versao: "preto" as const }} durationInFrames={RANKING_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="MotionRankingCreme" component={RankingDemo} defaultProps={{ versao: "creme" as const }} durationInFrames={RANKING_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="MotionPassosPreto" component={PassosDemo} defaultProps={{ versao: "preto" as const }} durationInFrames={PASSOS_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="MotionPassosCreme" component={PassosDemo} defaultProps={{ versao: "creme" as const }} durationInFrames={PASSOS_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="MotionGraficoPreto" component={GraficoDemo} defaultProps={{ versao: "preto" as const }} durationInFrames={GRAFICO_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="MotionGraficoCreme" component={GraficoDemo} defaultProps={{ versao: "creme" as const }} durationInFrames={GRAFICO_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="MotionAssinaturaPreto" component={AssinaturaDemo} defaultProps={{ versao: "preto" as const }} durationInFrames={ASSINATURA_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="MotionAssinaturaCreme" component={AssinaturaDemo} defaultProps={{ versao: "creme" as const }} durationInFrames={ASSINATURA_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="MotionNumeroPreto" component={NumeroDemo} defaultProps={{ versao: "preto" as const }} durationInFrames={NUMERO_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="MotionNumeroCreme" component={NumeroDemo} defaultProps={{ versao: "creme" as const }} durationInFrames={NUMERO_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="MotionFrasePreto" component={FraseDemo} defaultProps={{ versao: "preto" as const }} durationInFrames={FRASE_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="MotionFraseCreme" component={FraseDemo} defaultProps={{ versao: "creme" as const }} durationInFrames={FRASE_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="MotionCapituloPreto" component={CapituloDemo} defaultProps={{ versao: "preto" as const }} durationInFrames={CAPITULO_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="MotionCapituloCreme" component={CapituloDemo} defaultProps={{ versao: "creme" as const }} durationInFrames={CAPITULO_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="CartoesFotos" component={CartoesFotosDemo} durationInFrames={CARTOES_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="Cartoes" component={CartoesDemo} durationInFrames={CARTOES_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="BarraDeEnvio" component={BarraDemo} durationInFrames={BARRA_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="Mapa" component={MapaDemo} durationInFrames={MAPA_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="CartaoCreme" component={CartaoCremeDemo} durationInFrames={CREME_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="Moldura" component={MolduraDemo} durationInFrames={MOLDURA_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="TituloLaranja" component={TituloLaranjaDemo} durationInFrames={LARANJA_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="Interface" component={Interface} durationInFrames={INTERFACE_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="C04PrevSempre" component={PrevSempre} defaultProps={{ v: 1 as 1 | 2 | 3 }} durationInFrames={PREV_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="C04Ideias" component={C04Ideias} durationInFrames={C04_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="TelasFlutuando" component={Telas} durationInFrames={TELAS_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="Papelaria" component={PapelariaDemo} durationInFrames={PAPEL_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="Documentario" component={DocumentarioDemo} durationInFrames={DOC_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="WidgetsDeVidro" component={Widgets} durationInFrames={WIDGETS_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="LinhaDoTempo2" component={LinhaEditor} durationInFrames={LINHA2_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="LinhaDoTempo1" component={LinhaDoTempo} durationInFrames={LINHA_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="TituloGigante" component={TituloGigante} durationInFrames={TITULO_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="Orbita1" component={Orbita} defaultProps={{ solta: false }} durationInFrames={ORBITA_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="Orbita2" component={Orbita} defaultProps={{ solta: true }} durationInFrames={ORBITA_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="EfeitosReel01" component={EfeitosReel01} durationInFrames={EFEITOS_REEL_01_FRAMES} fps={30} width={1080} height={1920} />
    <Composition
      id="C02TiagoLemos"
      component={VideoTiagoLemos}
      durationInFrames={625}
      fps={30}
      width={1080}
      height={1920}
      defaultProps={c02TiagoEdicao as unknown as Edicao}
      calculateMetadata={calculaMetadados}
    />
    <Still
      id="CarrosselImpacto"
      component={CarrosselImpacto}
      width={CARROSSEL_W}
      height={CARROSSEL_H}
      defaultProps={{ n: 1 }}
    />
    <Still
      id="CarrosselGeradores3"
      component={CarrosselGeradores3}
      width={CARROSSEL_W}
      height={CARROSSEL_H}
      defaultProps={{ n: 1 }}
    />
    <Still
      id="CarrosselClaudeCode"
      component={CarrosselClaudeCode}
      width={CARROSSEL_W}
      height={CARROSSEL_H}
      defaultProps={{ n: 1 }}
    />
    <Composition
      id="CertiNews"
      component={CertiNews}
      durationInFrames={CERTI_NEWS_FRAMES}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="C02Legendas"
      component={C02Legendas}
      durationInFrames={C02_FRAMES}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="C02Cena1Teste"
      component={C02Cena1Teste}
      durationInFrames={108}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition id="Ep05Final" component={Ep05Final} durationInFrames={EP05_FINAL_FRAMES} fps={24} width={1080} height={1920} />
    <Composition id="Ep05Transformacao" component={Ep05Transformacao} durationInFrames={EP05_TRANSF_FRAMES} fps={24} width={1080} height={1920} defaultProps={{ transicao: "relogio" as const }} />
    <Composition id="Ep04MesmaCena" component={Ep04MesmaCena} durationInFrames={EP04_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="Ep04Gancho" component={Ep04Gancho} durationInFrames={EP04_TEXTO_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="Ep04Convite" component={Ep04Convite} durationInFrames={EP04_TEXTO_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="Ep04SomTeste" component={Ep04SomTeste} durationInFrames={EP04_SOM_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="HyperRealistCalma" component={HyperRealist} durationInFrames={HYPER_FRAMES} fps={24} width={1080} height={1920} defaultProps={{ versao: "calma" as const }} />
    <Composition id="HyperRealistInteressante" component={HyperRealist} durationInFrames={HYPER_FRAMES} fps={24} width={1080} height={1920} defaultProps={{ versao: "interessante" as const }} />
    <Composition id="HyperRealistAgressiva" component={HyperRealist} durationInFrames={HYPER_FRAMES} fps={24} width={1080} height={1920} defaultProps={{ versao: "agressiva" as const }} />
    <Composition id="VideoUpscale" component={HyperRealist} durationInFrames={HYPER_FRAMES} fps={24} width={1080} height={1920} defaultProps={{ versao: "interessante" as const, titulo: "video-upscale-4k", apoio: "Topaz Video IA", fonte: "entrada/video-upscale.mov" }} />
    <Composition id="GuardiaoOrmuk" component={HyperRealist} durationInFrames={193} fps={24} width={1080} height={1920} defaultProps={{ versao: "interessante" as const, titulo: "Guardião-Ormuk", apoio: "Magi 2", fonte: "entrada/ormuk.mov", saida: 48 }} />
    <Composition id="SkateAlien" component={HyperRealist} durationInFrames={939} fps={60} width={1080} height={1920} defaultProps={{ versao: "interessante" as const, kicker: "studies", titulo: "skate-alien", apoio: "motion control", fonte: "entrada/skate-alien.mov", saida: 48 }} />
    <Composition id="AlienClean" component={HyperRealist} durationInFrames={376} fps={24} width={1080} height={1920} defaultProps={{ versao: "interessante" as const, kicker: "", titulo: "Clean up image", apoio: "add Bokeh effect with green fog tone", fonte: "entrada/render-alien-10.mov", saida: 48 }} />
    <Composition id="AlienSkate" component={HyperRealist} durationInFrames={376} fps={24} width={1080} height={1920} defaultProps={{ versao: "interessante" as const, kicker: "studies", titulo: "skate-alien", apoio: "motion control", fonte: "entrada/render-alien-10.mov", saida: 60 }} />
    <Still id="TextoSkateAlienPng" component={TextoSozinho} width={1080} height={1920} defaultProps={{ kicker: "studies", titulo: "skate-alien", apoio: "motion control" }} />
    <Composition id="EletropostoGraficoFrota" component={GraficoFrota} durationInFrames={GRAFICO_FROTA_FRAMES} fps={30} width={1920} height={1080} />
    {ANIMACOES.map((a) => (
      <Composition key={a.id} id={a.id} component={a.comp} durationInFrames={framesDe(a.seg)} fps={30} width={1920} height={1080} />
    ))}
    <Composition id="EletropostoMapaEstacoes" component={MapaEstacoes} durationInFrames={MAPA_ESTACOES_FRAMES} fps={30} width={1920} height={1080} />
    <Composition id="EletropostoGraficoFrotaAlpha" component={GraficoFrotaAlpha} durationInFrames={GRAFICO_FROTA_FRAMES} fps={30} width={1920} height={1080} />
    <Composition id="C02Broll" component={C02Broll} durationInFrames={C02_BROLL_FRAMES} fps={30} width={1080} height={1920} />
    <Composition
      id="UmVideoNasceAqui"
      component={UmVideoNasceAqui}
      durationInFrames={NASCE_FRAMES}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition id="LogicaTortaTesteBueiro" component={TesteBueiro} durationInFrames={TESTE_BUEIRO_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="TesteThree" component={TesteThree} durationInFrames={TESTE_THREE_FRAMES} fps={30} width={1080} height={1920} />
  </>
);
