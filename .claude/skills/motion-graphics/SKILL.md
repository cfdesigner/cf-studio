---
name: motion-graphics
description: Banco de motion graphics em tela cheia, sem pessoa em cena (CFDesigner). Use quando o dono digitar /motion-graphics, pedir "motion graphics", "cartão de capítulo", "texto animado", "gráfico animado" ou uma cena só de arte, sem gravação. Para efeitos sobre vídeo de pessoa falando, use a skill efeitos.
---

# Motion graphics (`/motion-graphics <nome>`)

Pedido do dono em 05/12/2026: banco separado do `efeitos`. Cenas **sem pessoa em vídeo**, só a tela com a arte animada. Design system: CFDesigner (preto como padrão, creme só para destaque, `FundoCF`, `TituloScript`, âmbar, losangos). Componentes em `design-systems/cfdesigner/motion/`.

**Sempre duas versões** (pedido do dono, 05/12/2026): preto e creme, com os mesmos movimentos. Os movimentos seguem os do banco `efeitos`: bounce na entrada, flutuação bem leve (4 px), linha de cima primeiro e a de baixo subindo letra por letra com o traço se desenhando.

**Fluxo** (o mesmo do banco de efeitos): um por vez → storyboard → aprovação → vídeo curto → "pode implementar" → salvar aqui, commit e push. Valem as regras do `CLAUDE.md` e a entrada de título da skill `efeitos` (linha de cima primeiro, a de baixo sobe letra por letra).

## Os 10 primeiros (lista aprovada pelo dono em 05/12/2026; só 9:16)

| Nome | O que é |
| --- | --- |
| `capitulo` | cartão de capítulo: número grande e título |
| `frase` | frase em tipografia cinética, palavra por palavra |
| `numero` | número grande que conta, com complemento em outra linha |
| `grafico` | barras e linha que crescem |
| `passos` | processo em etapas, com a linha avançando |
| `comparacao` | A contra B (antes e depois) |
| `ranking` | lista de 3 a 5 itens em cartões |
| `prompt` | caixa de texto digitando e o resultado aparecendo |
| `colagem` | fotos e recortes sobre papel, com profundidade |
| `assinatura` | revelação do logo para abrir ou fechar |

## Aprovados

| Nome | Componente | O que faz | Precisa de |
| --- | --- | --- | --- |
| `capitulo` | `Capitulo` | losango se desenha, número com bounce e título; 4 s, sem som | número, linha curta e uma palavra |
| `frase` | `Frase` | duas linhas sobem inteiras, palavra gigante com bounce e palavra em pincel letra por letra; sai crescendo com bounce e voltando para trás; 4 s, sem som | duas linhas curtas, uma palavra gigante e uma palavra de fecho |
| `numero` | `Numero` | contador com anel de marcas acendendo, bounce na chegada, palavra em pincel e linha de apoio subindo; mesma saída da `frase`; 4 s, sem som | valor, uma palavra e uma linha curta |
| `assinatura` | `Assinatura` | símbolo com bounce, nome subindo, reflexo (visível na creme) e frase em 2 linhas; fundo `losangos`; logo branco no preto e metálico no creme; sem cantos em volta; 3 s, sem som | nada (frase opcional, em 2 linhas) |
| `grafico` | `Grafico` | título com a palavra em pincel grande passando um pouco sobre a linha de cima, barras com bounce, linha se desenhando, selo e complemento; fundo `grade`; 4 s, sem som | título, palavra, 3 a 6 valores com rótulos, selo e uma linha curta |
| `passos` | `Passos` | título com palavra em pincel, losangos numerados com bounce, linha avançando e texto subindo; fundo `losangos`; 4 s, sem som | título, palavra e 2 a 4 passos (nome + complemento) |
| `ranking` | `Ranking` | cartões entrando do último para o 1º, que chega por último, em âmbar e maior; fundo `orbitas`; 4 s, sem som | título, palavra e 3 a 5 itens (nome + complemento) |
| `comparacao` | `Comparacao` | cartão "antes" entra pela esquerda, o destacado pela direita com bounce e o primeiro apaga; fundo `pontos`; 4 s, sem som | título, palavra e dois lados (rótulo + até 3 itens) |
| `prompt` | `Prompt` | texto digitado na caixa, botão apertado, barra e a imagem nascendo do borrado ao nítido; fundo `grade`; 4 s, sem som | título, palavra, duas linhas de texto e a imagem |
| `colagem` | `Colagem` | fotos de borda rasgada caindo sobre papel, fitas âmbar, etiqueta e camadas com profundidade; fundo `timeline`; 4 s, sem som | título, palavra, 4 fotos ou recortes e a etiqueta |

Modelos: `producoes/motion-capitulo/`, `producoes/motion-frase/`, `producoes/motion-numero/`, `producoes/motion-assinatura/`, `producoes/motion-grafico/`, `producoes/motion-passos/`, `producoes/motion-ranking/`, `producoes/motion-comparacao/`, `producoes/motion-prompt/` e `producoes/motion-colagem/` (composições `Motion<Nome>Preto` e `Motion<Nome>Creme`). Fundo visor nas duas versões (exceções: `assinatura` e `passos` usam losangos, `grafico` usa grade, `ranking` usa órbitas, `comparacao` usa pontos, `prompt` usa grade e `colagem` usa timeline). O dono pede fundos da marca que apareçam bem.

Título com palavra em pincel sobre a linha de cima: na creme a faixa âmbar não pode cobrir as letras de cima (descer a palavra).

Ritmo (ajuste do dono na `frase`): entrada rápida, tudo na tela em menos de 1 s; saída curta.
