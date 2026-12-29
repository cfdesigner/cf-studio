# "Três segundos": decupagem (aprovada pelo dono em 28/12/2026)

**Regra do dono (28/12/2026):** cada cena tem pelo menos 2 ângulos do mesmo momento. 20 s, 6 cenas, 18 planos.

| Cena | Tempo | Planos (ângulo e duração) | Som |
|---|---|---|---|
| 1. O caça passa | 0–3 s | A: de baixo, no telhado, o caça enche o quadro (1,2) · B: de cima, a sombra corre sobre os telhados (1,0) · C: detalhe do lençol vermelho chicoteado (0,8) | Turbina, percussão |
| 2. Três da manhã | 3–7 s | A: detalhe do relógio às 3h e copo d'água (1,3) · B: quarto em três quartos, alguém deitado, cortina leve (1,5) · C: o cachorro levanta a cabeça (1,2) | Calma, grilos |
| 3. O clarão | 7–8,5 s | A: horizonte acende laranja, bem longe (0,8) · B: de dentro do quarto, a luz corre pela parede (0,7) | Silêncio total |
| 4. A espera | 8,5–10 s | A: pessoa de costas no telhado (0,8) · B: detalhe do olho com o laranja refletido (0,7) | Silêncio total |
| 5. O som chega | 10–14,5 s | A: janela treme, cortina estoura para dentro (1,0) · B: o copo salta e a água voa (0,7) · C: o lençol é arrancado do varal (0,8) · D: na rua, de longe, gente saindo às pressas (1,0) · E: a tinta do desenho escorre (1,0, feito na edição) | Estrondo, percussão com tudo |
| 6. Amanhecer | 14,5–20 s | A: coluna de fumaça sobre a cidade, plano aberto (1,7) · B: uma mão recolhe o lençol vermelho do chão (1,5) · C: volta ao aberto, mais longe, com a frase "Precisão para quem?" (2,3) | Resta o vento; última batida na frase |

- Do clarão (7 s) ao som (10 s) são 3 segundos exatos: é o título
- **Para o mesmo momento parecer o mesmo lugar:** gerar primeiro o plano A; nos outros ângulos, anexar o plano A como referência
- O lençol vermelho costura a história: voando, arrancado, recolhido
- Nada de ferido, sangue ou porto real

## Geração (Seedream 5.5 no Magnific, 9:16, 2k)
O dono pediu para gerar tudo por aqui (28/12/2026), começando por 3 imagens para aprovar. As outras 13 foram aprovadas e geradas no mesmo dia.
- Cena 1 pronta, 170 créditos: [1A caça](https://www.magnific.com/app/creation/1lE9ommr4r), [1B sombra](https://www.magnific.com/app/creation/SyKACnhUb8), [1C lençol](https://www.magnific.com/app/creation/s7qRvz9l8e). Cópias em `tres-segundos/`; originais PNG em `out/`, fora do git
- Referências das próximas: 1A (lugar e paleta) + estilo do Eletroposto. 60 créditos cada
- Cenas 2 a 6 prontas, 780 créditos (950 no total): [2A relógio](https://www.magnific.com/app/creation/LwH3fFDswO), [2B quarto](https://www.magnific.com/app/creation/tCM1nVMmZJ), [2C cachorro](https://www.magnific.com/app/creation/hupxceHvqL), [3A clarão](https://www.magnific.com/app/creation/w41zFrX7EI), [3B parede](https://www.magnific.com/app/creation/3z7esOSREY), [4A telhado](https://www.magnific.com/app/creation/TdZf9z1VNR), [4B olho](https://www.magnific.com/app/creation/EbogDhfuuO), [5A cortina](https://www.magnific.com/app/creation/6AUDj4YiJO), [5B copo](https://www.magnific.com/app/creation/8aTKzBAIrU), [5C lençol solto](https://www.magnific.com/app/creation/DoGuiDbpcl), [5D rua](https://www.magnific.com/app/creation/aFdL0BVfSh), [6A fumaça](https://www.magnific.com/app/creation/s7qRfkZl8e), [6B mão](https://www.magnific.com/app/creation/IfVkYmPtvE). 5E é feito na edição; 6C sai de 6A
- O relógio de 5B está certo (3h, só inclinado); os relógios pequenos ao fundo de 2B, 2C e 5A não são legíveis no vídeo
- As imagens vêm com cara de dia; a noite entra na cor, com o vermelho protegido (`simular_desenho.py`)

## Simulação inteira (28/12/2026)
`som_desenho.py <som.wav>` e depois `montar_desenho.py <Bebas.ttf> <som.wav> <saida.mp4>`. São 22,7 s com a logo; clarão em 7,125 s e som em 10,125 s.
- **Sem aviso de IA na tela** (dono: é animação)
- **Duas músicas** (dono): uma calma nos momentos calmos, uma intensa nos intensos. Silêncio total entre o clarão e o som
- **Duas frases:** "Precisão para quem?" na fumaça e, no fim, "Cuba não está só / o mundo ouviu". "O mundo ouviu" foi ideia do dono; "Cuba não está só" espera a aprovação dele
- **Letras com movimento** (`letras.py`, pedido do dono): PRECISÃO chega alinhada; QUEM? bate em vermelho e entorta as letras; CUBA é carimbada letra a letra; NÃO e SÓ vêm de lados opostos e se juntam a ESTÁ; "o mundo ouviu" abre uma onda que atravessa a tela
- **Sons realistas e músicas:** gerados e inseridos (`SONS-TRES-SEGUNDOS.md`)

## Versão final v1 (29/12/2026)
- Os 16 planos animados pelo dono (guardar em `public/entrada/tres-segundos/`, `1A.mp4` a `6B.mp4`, fora do Git; 720p, só o 3A em 1080p). Trecho, velocidade e câmera de cada um: `VID` em `montar_desenho.py`
- 5A usa o segundo estouro (quadro 45), no instante do estrondo; 4B usa só o começo, antes da lágrima; 5C para antes de o tecido virar tinta laranja

## v2 (29/12/2026): trilha de cinema e explosão
- O dono não gostou das duas músicas geradas. Trilha orquestral própria em `trilha_cinema.py`; explosão em camadas em `som_desenho.py`
- Versão A: silêncio no clarão, explosão 3 s depois. Versão B (`clarao`): explosão também se ouve no clarão
