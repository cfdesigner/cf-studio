# Estilo: o que as três referências têm em comum

Análise de três vídeos verticais enviados pelo dono em 29/12/2026.

**Em uma frase:** uma pessoa sozinha, quase em silhueta, contra uma fonte de luz quente que aparece no quadro, com sombras frias ou neutras, câmera lenta e um só movimento por plano.

Como ler os números:
- **Medido**: calculado nos quadros (cor, luminância, cortes, movimento do fundo).
- **≈**: estimado olhando os quadros (tamanho da figura, posição, tipo de lente).
- Luminância vai de 0 (preto) a 100 (branco), no valor do vídeo como ele é exibido.

## 1. As referências

| | V1 Campo | V2 Quarto | V3 Céu |
|---|---|---|---|
| Cena | Homem de costas andando no capim alto, sol atrás | Rapaz no computador, prova reprovada, desaba na mesa | Rapaz de perfil, olha o céu e abaixa a cabeça |
| Arquivo | 486×864 | 234×416 (baixa) | 464×832 |
| Duração | 12,88 s | 14,71 s | 5,21 s |
| Quadros por segundo | 24 | 24 | 24 |
| Planos | 1 | 5 | 1 |
| Duração média do plano | 12,88 s | 2,94 s | 5,21 s |

## 2. O que eles têm em comum

| Traço | V1 | V2 | V3 | Regra do estilo |
|---|---|---|---|---|
| Quadros por segundo | 24 | 24 | 24 | **24, sempre** |
| Formato | 9:16 | 9:16 | 9:16 | **vertical** |
| Matiz das cores quentes (mediana) | 28° | 22° | 24° | **laranja, 22° a 28°** |
| Matiz das cores frias (mediana) | 252° (violeta, só 3% da imagem) | 200° (ciano) | 184° (verde-azulado) | **frio oposto ao laranja; 184° a 200° é o mais forte** |
| Área quente / área fria | 46% / 3% | 18% / 19% | 41% / 26% | quente nunca some |
| Luminância média | 34 | 16 | 49 | **abaixo de 50** |
| Contraste (percentil 95 menos percentil 5) | 83 | 56 | 66 | **55 a 85** |
| Branco estourado (acima de 97) | 0,0% | 0,1% | 0,4% | **menos de 0,5% da imagem** |
| Pessoas em cena | 1 | 1 | 1 | **uma só** |
| Olhar para a câmera | não | não | não | **nunca** |
| Fonte de luz visível no quadro | sol | luminária e tela | sol, a partir de ≈3,9 s | **sim** |
| Texto sobreposto | não | não | não | **nenhum** |
| Tremor de câmera | 0,1% do quadro | 0,01% nos planos medidos | 0,2% na horizontal | **câmera estabilizada** |

## 3. Cor

Paletas medidas, com a parte da imagem que cada cor ocupa:

| V1 Campo | V2 Quarto | V3 Céu |
|---|---|---|
| `#120f10` 31% | `#030406` 60% | `#b0a999` 23% |
| `#362921` 19% | `#476880` 11% | `#818b83` 20% |
| `#afa999` 15% | `#2b323b` 9% | `#5a6f6e` 17% |
| `#5e4c49` 13% | `#b55c25` 8% | `#352c2a` 16% |
| `#e8d7bf` 11% | `#8d99a7` 7% | `#454f50` 14% |
| `#827e79` 11% | `#6f381e` 5% | `#ecd1bc` 10% |

- **Altas luzes creme, não brancas**, nos dois vídeos com sol: `#ebd9c1` (V1) e `#ebd0b9` (V3).
- **Saturação média:** V1 28%, V2 47%, V3 20%. O V2 é saturado; V1 e V3 são lavados.
- **Preto:** V1 e V2 chegam ao preto (percentil 1 = 1 e 0). O V3 tem preto levantado (percentil 1 = 13), com cara de filme.

**Paleta comum sugerida** (síntese minha, a partir das medidas):

| Papel | Cor | Proporção |
|---|---|---|
| Preto de base | `#0c0d10` | 40% |
| Sombra quente | `#362921` | 20% |
| Frio médio | `#476880` | 20% |
| Laranja | `#b55c25` | 10% |
| Luz creme | `#ebd4bd` | 10% |

## 4. Luz

| | V1 | V2 | V3 |
|---|---|---|---|
| Direção | contraluz | lateral, dois lados | contraluz |
| Principal | sol baixo, quente | tela, ciano | sol, creme |
| Segunda luz | céu frio | luminária, laranja | céu verde-azulado |
| Sombra (abaixo de 20) | 45% | 66% | 11% |
| Meio-tom (20 a 70) | 40% | 34% | 73% |
| Alta luz (acima de 70) | 15% | 0,5% | 15% |
| Ponto mais claro (horizontal, vertical) | 71 a 78%, 30 a 32% | muda a cada plano | 70 a 100%, 32 a 40% |

- **Nos dois vídeos com sol, ele fica à direita, a um terço da altura** (x ≈ 75 a 80%, y ≈ 32 a 40%).
- **O assunto é mais escuro que o fundo** no V1, no V3 e no último plano do V2.
- **Atmosfera:** névoa e reflexo de lente no V1 e no V3; no V2 a profundidade vem do desfoque.

## 5. Câmera

| Plano | Movimento | Números |
|---|---|---|
| V1 | Avanço seguindo a pessoa pelo capim | Figura quase constante, ≈10% da altura; céu desloca menos de 0,4% da largura por segundo; o capim passa perto da lente |
| V2, plano 1 | Fixa, ao que parece | Fundo preto, sem pontos para medir; quem se move é o ator |
| V2, plano 2 | Avanço rápido com o foco chegando | O mouse vai de ≈53% a ≈98% da largura em ≈1 s; depois para |
| V2, plano 3 | Fixa | zoom de 0,1% por segundo |
| V2, plano 4 | Fixa, de cima | zoom de 0,05% por segundo |
| V2, plano 5 | Afastamento lento, digital | −3,2% por segundo, −15% no total |
| V3 | Arco em volta da pessoa, com aproximação | O fundo corre 100% da largura (≈20% por segundo) e gira ≈20° (≈4° por segundo); a cabeça cresce ≈80 a 95% |

- **Um só gesto de câmera por plano**, sem vaivém.
- **O movimento revela algo:** a pessoa no capim (V1), a solidão no quarto (V2), o sol atrás da cabeça (V3).
- **Profundidade:** primeiro plano desfocado e fundo distante (V1 e V2); figura contra o céu (V3).

## 6. Duração dos planos

| Plano | Início | Fim | Duração | Enquadramento |
|---|---|---|---|---|
| V1, único | 0,00 | 12,88 | 12,88 s | aberto |
| V2, 1 | 0,00 | 2,50 | 2,50 s | close do rosto |
| V2, 2 | 2,50 | 5,42 | 2,92 s | detalhe da mão no mouse |
| V2, 3 | 5,42 | 7,83 | 2,42 s | detalhe da tela |
| V2, 4 | 7,83 | 9,58 | 1,75 s | mão, de cima |
| V2, 5 | 9,58 | 14,71 | 5,12 s | aberto, silhueta |
| V3, único | 0,00 | 5,21 | 5,21 s | médio, vira close |

- **7 planos no total:** média de 4,69 s, mediana de 2,92 s.
- **Todos os cortes são secos.** Nenhuma transição.
- **Dois modos:** plano único contemplativo (5 a 13 s) ou sequência com detalhes de 1,75 a 3 s e um último plano aberto de ≈5 s, o mais longo.

## 7. Receita para aplicar

Valores de partida sugeridos por mim com base nas medidas:

| Parâmetro | Valor |
|---|---|
| Formato | 1080×1920, 24 fps |
| Plano único | 5 a 13 s |
| Sequência | 4 detalhes de 1,75 a 3 s e um final aberto de 5 s |
| Luminância média | 15 a 50 (alvo 33) |
| Área em sombra | 45 a 65% (dramático) ou ≈10% (sonhador) |
| Luz principal | atrás do assunto, laranja a creme, em x 75% e y 33% |
| Luz de preenchimento | fria, matiz 184° a 200°, fraca |
| Saturação média | 20 a 30% natural; até 47% no noturno |
| Avanço ou afastamento | ≈3% por segundo |
| Arco | fundo a ≈20% da largura por segundo, giro de ≈4° por segundo |
| Tremor | até 0,2% do quadro |
| Corte | seco |

## 8. Onde eles diferem

- **V2 é o mais distante:** noturno, saturado, com história em cinco planos. V1 e V3 são diurnos, lavados e de plano único.
- **O violeta do céu só existe no V1.**
- **O afastamento só existe no V2.** V1 e V3 se aproximam.

## 9. Limites desta análise

- São só três vídeos: os traços comuns são um bom ponto de partida, não uma regra provada.
- Os arquivos são comprimidos e pequenos, principalmente o V2. Granulado e nitidez reais não dão para medir.
- A marca do TikTok do V2 foi ignorada nas medidas de cor.
- Lente e distância reais não aparecem no arquivo, por isso não há número para elas.
