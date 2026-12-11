# Ruaria Skateparks: ficha de produção

**Identidade em uma linha:** rua e obra em preto e branco com um vermelho forte como assinatura (em construção, etapa 1 em aprovação).

## Referências de origem
- Site ruariaskateparks.com.br (CSS, imagens, textos) e prints do Instagram @ruariaskateparks (11/12/2026).
- **Logos oficiais, enviados pelo dono em 11/12/2026** (`assets/logos/`): `logo-fundo-escuro.png` (símbolo vermelho + nome branco), `logo-fundo-claro.png` (símbolo vermelho + nome `#202020`), `simbolo.png` (só o símbolo) e `instagram-arroba.png` (@ruariaskateparks em vermelho `#E4231F`). Não redesenhar nem recolorir.

## Regras do dono para esta marca
- **Base: vermelho, preto e branco** (11/12/2026). Amarelo e azul do site atual saem de protagonistas.
- O site atual está genérico e o Instagram sem identidade: o design system serve aos dois.
- Regras gerais do `CLAUDE.md` valem (entrelinha curta, legenda sem ponto final, limpo e premium).

## Título em planos (sombra), regra do dono em 11/12/2026
Títulos de Anton com mais de uma linha usam **sombra entre as linhas**: cada linha fica num plano mais perto de quem vê, e a de baixo projeta sombra para cima, sobre a base das letras da linha de cima. Entrelinha ~0,88 a 0,94. Em HTML: `class="sombra"` no título e `<span class="l">` por linha (regra em `ruaria.css`). Em Remotion: `textShadow: sombraTitulo(cor, profundidade)` de `tokens.ts` em cada linha a partir da segunda, com `position: "relative"`. Linha única não leva sombra.

## Cores e tipografia (etapa 1, a aprovar)
Ver `tokens.ts`. Vermelho `#FF1A1A` (oficial, medido no arquivo de logo; o @ do Instagram usa `#E4231F` e o CSS do site `#E82020`: usar sempre `#FF1A1A`), preto `#0B0B0C`, branco `#F4F4F1`; apoio: vermelho obra `#C4151C`, grafite `#1B1B1D`, concreto `#B9B9B3`.
**Azuis do briefing (11/12/2026, pedido do dono: mais cores na tabela, azul como quebra):** medidos no PDF `clientes/ruaria-skate-parks/BRIEFING.md`: noite `#070F1F`, marinho `#0D1A33`, ardósia `#3A4353`, pedra `#D0CBC9` / `#DFDBD7`. Propostas: azul sinal `#2E7BD6` (cadarço da capa) e azul gelo `#A9C4E8`. Regras: vermelho segue a assinatura (um ponto por peça); noite e marinho podem trocar o preto em peças técnicas e institucionais; azul sinal só em linha, ícone ou dado, nunca em bloco grande; pedra é o papel claro quente (texto em marinho ou ardósia). Vermelho e azul sinal não se tocam em bloco.
Título: **Anton** (aprovado pelo dono em 11/12/2026). Texto: Outfit. Rótulos: Lexend. A fonte "Ruaria Skateparks" do site só tem os caracteres da logo (1,3 KB).

## Movimento e capa (etapa 2, teste em aprovação)
Referência do dono (11/12/2026): título gigante com a foto dentro das letras e a pessoa por cima, papel cinza de concreto com grão, pincelada vermelha. Movimento seco e rápido (`movimento.ts`): letras abrem da esquerda para a direita em ~14 quadros, pincelada em 12, varredura vermelha rugosa entre cenas. Componentes: `TituloFoto`, `Papel`, `Pincelada`, `Varredura`. Teste: `Ruaria-Etapa2-Teste` (9 s, 9:16). Recorte da pessoa por `rembg` (`hero-recorte.png`).

## Templates de imagem 4:5 (etapa 2b, em aprovação)
O dono pediu começar por **templates** (não vídeo). Referências dele (11/12/2026): título gigante com pessoa por cima, palavra vertical, faixas diagonais, colagem P&B e, **como padrão premium, um layout de site escuro** (grafite fosco, foto grande com fade, rótulos finos, cartões, botão de cor). Templates: `Ruaria-T1-Premium` (escuro, premium), `T2-Vertical`, `T3-Faixas`, `T4-Colagem` (1080×1350, `components/Templates.tsx`). Final em PNG `--scale=2.5`.

## Páginas HTML (abrir no navegador)
`html/design-system.html` (marca, cor, tipografia, imagem, componentes, templates e regras) e `html/site-home.html` (layout da home do site, proposta no estilo premium escuro). Compartilham `html/ruaria.css`. Fotos: as do site atual, até o dono mandar as originais. Imagens artísticas: o dono gera no Nano Banana ou GPT Image; eu escrevo o prompt.

## Linha técnica real (assinatura, v0.2)
O dono enviou (11/12/2026) a **planta topográfica** de uma pista (curvas de nível em laranja, implantação em vermelho) e a **foto da pista pronta** do mesmo tipo de projeto (bowl em jardim de condomínio, dois skatistas). `assets/planta/planta-linhas.png` é a planta recolorida para fundo escuro (curvas em branco, implantação em `#FF1A1A`), **sem coordenadas, nome de terceiros nem texto de margem**. Origem em `clientes/ruaria-skate-parks/entrada/`. Uso: divisão diagonal "Do desenho à pista" da home e, daqui para a frente, fundo de posts. Não publicar a planta com coordenadas ou nome do cliente sem autorização. Pedir o arquivo vetorial (DWG ou PDF) para ficar nítido em tela grande.

## Etapas seguintes (pendentes)
Legendas (4 opções), números, terceiro (só se pedir), fecho final, site.

## Proibido neste design system
Amarelo e azul como protagonistas; logo redesenhado; fotos de obra sem tratamento padrão misturadas com capas coloridas.

### O que evita cara de template
Vermelho como acento raro e preciso, não em tudo; uniforme vermelho e obra real como protagonistas; título pesado e curto, texto de apoio pequeno.

## Exemplos que renderizam
`Ruaria-Etapa1` (Still 1900×1100).

## Versão Noite (v0.3, 11/12/2026)
Aplicação dos azuis do briefing: `html/site-home-v3-noite.html` (fundo noite/marinho, fios em azul gelo, vermelho só nos pontos de ação e no eixo A–A, nova seção "Como projetamos" com a tríade estética, estrutura e utilidade, assinatura "Onde tem Ruaria, tem projeto perfeito" no fecho) e a composição `Ruaria-T1v3-Noite`. Comparar com a v0.2 em preto e escolher.

## Fotos de apoio, versões Noite e celular (11/12/2026)
- **Fotos de apoio** (`assets/referencias/`, 8 fotos de banco enviadas pelo dono): tratamento padrão = cinza mapeado de azul-noite a azul gelo, com 18% da cor original. Usadas nas capas da proposta e do levantamento e nos templates Noite. Vêm **depois** das fotos reais da Ruaria; origem: banco de imagens (confirmado pelo dono em 11/12/2026). São provisórias: o plano é trocar por fotos reais dos skatistas da Ruaria, à medida que o dono for recebendo.
- **Templates Noite:** `Ruaria-T2v3-Noite` (vertical), `Ruaria-T3v3-Noite` (faixas), `Ruaria-T4v3-Noite` (colagem), além de `Ruaria-T1v3-Noite`.
- **Celular:** `html/site-home-v3-noite.html` e `site-home-v2.html` têm layout responsivo (até 900 px e até 420 px), sem rolagem lateral. Levantamento e proposta também.
