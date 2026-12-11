// Ruaria Skateparks: tokens (ETAPA 1, em aprovação).
// "medida" = lida do material da marca; "proposta" = sugerida por mim, aguardando o dono.

export const colors = {
  // vermelho: base da marca, decisão do dono em 11/12/2026
  vermelho: "#FF1A1A", // oficial: cor do símbolo no arquivo de logo enviado pelo dono (11/12/2026)
  vermelhoSite: "#E82020", // medida: --brand-red do CSS do site (tom do site atual)
  vermelhoObra: "#C4151C", // proposta: vermelho mais fundo para áreas grandes e texto sobre claro
  // preto
  preto: "#0B0B0C", // proposta: fundo do Instagram da marca é preto quase puro
  grafite: "#1B1B1D", // proposta: cartões e camadas sobre o preto
  tinta: "#292A2F", // medida: --ink do site
  // branco e concreto
  branco: "#F4F4F1", // medida: --paper do site (#f3f3f1)
  concreto: "#B9B9B3", // proposta: cinza do concreto das obras, apoio e legenda secundária
  linha: "#D9D9D6", // medida: --line do site
  // azuis do briefing (01/05/2024, medidos na capa e nas páginas do PDF do dono; liberados por ele em 11/12/2026)
  noite: "#070F1F", // medida: fundo da capa do briefing, alternativa ao preto
  marinho: "#0D1A33", // medida: texto e fundo escuro das páginas internas
  ardosia: "#3A4353", // medida: títulos sobre papel claro
  pedra: "#D0CBC9", // medida: papel quente do fundo das páginas claras
  pedraClara: "#DFDBD7", // medida: papel mais claro (p. 4)
  azulSinal: "#2E7BD6", // proposta: azul vivo inspirado no cadarço da capa; apoio pontual
  azulGelo: "#A9C4E8", // proposta: azul claro para linhas finas e legenda sobre noite
  // o que sai de protagonista (apoio pontual no máximo)
  amareloSite: "#E5E33E",
  azulSite: "#0E659C", // descartado: o azul vivo agora é o azulSinal
} as const;

export const typography = {
  titulo: '"Anton", sans-serif', // proposta (opção A); opção B: Archivo Black
  texto: '"Outfit", sans-serif', // já usada pelo site
  rotulo: '"Lexend", sans-serif',
} as const;

export const spacing = { margem: 72, entrelinhaTitulo: 0.88, entrelinhaTexto: 1.22 } as const;

/** Título em planos: a linha de baixo projeta sombra sobre a base da linha de cima (aprovado pelo dono em 11/12/2026).
 * Usar em cada linha, a partir da segunda, de títulos de Anton com mais de uma linha. */
export const sombraTitulo = (cor = "4,8,18", fundo = 14) =>
  `0 -${fundo}px ${fundo + 4}px rgba(${cor},.75), 0 -${Math.round(fundo / 3)}px ${Math.round(fundo / 3)}px rgba(${cor},.55), 0 -1px 1px rgba(${cor},.4)`;
