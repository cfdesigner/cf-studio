---
name: "personagem-hiper-realista"
description: "Cria personagem hiper-realista no Magnific: base de argila (busto ou corpo inteiro), texturas reais, foto chata, folha de personagem e cenário com imperfeições. Use ao pedir personagem ou criatura realista."
---

# Personagem hiper-realista (Magnific)

Fluxo em 5 etapas: base de argila, mapa de texturas, foto chata, folha de personagem, cenário. Cada etapa só começa depois que o usuário aprovar a anterior.

## Busto ou corpo inteiro

O padrão é o busto, mas de vez em quando o usuário pede o personagem inteiro. Perguntar em uma linha qual dos dois se não ficar claro. As diferenças estão marcadas em cada etapa como "Corpo inteiro".

## Regras de conduta (valem sempre)

- Nunca gerar, fazer upscale ou finalizar nada no Magnific sem antes informar o custo em créditos e ter um sim do usuário. Rodar `simulate_cost` antes de cada geração e mostrar o valor.
- Se o simulador não suportar a ação (ex.: `video_finalize_draft`, Topaz), dizer que não dá pra prever o preço e perguntar se quer rodar mesmo assim.
- Quando o usuário for passando características aos poucos, só anotar e confirmar. Só montar o prompt e gerar quando ele disser que finalizou.
- Se algo for ambíguo (ex.: "zero cor"), confirmar em uma pergunta curta antes de anotar.
- Todo prompt de imagem ou vídeo segue esta ordem: estilo, sujeito (se houver), ambiente, ângulo de câmera, câmera, iluminação, composição, efeitos visuais.
- Olhar o resultado (`creations_read` para imagem, `video_view_frames` para vídeo) antes de afirmar que ficou como pedido. Se não olhou, dizer que ainda não conferiu.
- Falar em português, tom direto e simples.

## Etapa 1: base de argila (o "boneco")

Base de forma do personagem inteiro. Prompt em inglês com estas regras:

- Argila cinza fosca, zero cor, como obra de escultor profissional.
- Sem marca de dedo, sem rachadura, sem manchas.
- Não pode ser liso: pelo esculpido fio a fio, poros, rugas, cicatrizes, narinas, lábios, dentes e olhos detalhados, anatômico e vivo.
- Roupas e acessórios com dobras e textura de tecido esculpidas, cada conta ou peça esculpida individualmente.
- Fundo de estúdio cinza liso, base simples de argila, lente 85mm macro, luz direcional suave lateral que revele a textura, sujeito preenchendo o quadro.
- Busto: ângulo de três quartos na altura dos olhos, busto centralizado.
- Corpo inteiro: escultura de corpo inteiro em pose neutra e simétrica o bastante pra ser lida (de pé, braços levemente afastados do corpo, mãos e pés visíveis), enquadramento vertical ou 4:3 mostrando a figura completa da cabeça aos pés, lente 50mm. Descrever também corpo, mãos, garras e pés esculpidos com o mesmo nível de detalhe.

Modelos: GPT Image 2.6 (80 créditos, foi o preferido pelo realismo e detalhe) e Nano Banana 2.1 (50 créditos). GPT 2.6 não aceita 5:4, usa 4:3. Gerar nos dois e deixar o usuário comparar.

## Etapa 2: mapa de texturas reais

1. Olhar a base aprovada e listar toda textura que aparece, por parte do corpo.
2. Buscar fotos reais gratuitas no banco do Magnific com `stock_search` (`content_type: photo`, `license: free`, `ai_generated: excluded`). Se não achar a exata, buscar parecida e avisar que é parecida.
3. Baixar pela conta custa 40 créditos por foto. Oferecer ao usuário baixar de graça pelo Freepik e mandar no chat. Só salvar na conta com a escolha dele.
4. Quando o usuário mandar as fotos, subir com `creations_upload_image`, uma por vez, no máximo 3 a 4 chamadas por resposta, e dar nome por parte do corpo: `img_pelo_urso_juba`, `img_rosto_lobo`, `img_focinho_nariz`, `img_presas_osso`, `img_dentes`, `img_manto_juta`, `img_contas_madeira`, `img_medalhao_metal`, `img_corda_borda_manto`, `img_franjas_borlas`, `img_cicatriz_rosto`.
5. Exemplo de mapa usado: pelo de urso (juba), lobo cinza (rosto), nariz de cachorro em macro (focinho), crânio e osso seco (presas), dentes de crânio (dentes), juta grossa (manto), contas de madeira (contas), metal arranhado (medalhões), corda velha (borda do manto), franjas ou borlas (tassels), cicatriz de pele (cicatriz). O que não tiver foto vira descrição escrita no prompt.
6. Corpo inteiro: além das partes do busto, mapear o corpo (pelo do tronco e das pernas, pele das mãos e dos pés, garras, couro de cintos e braçadeiras, tecido de saia ou calça, fivelas de metal). Costuma passar do limite de referências, então priorizar o que mais aparece e descrever o resto por escrito.

Limite de referências: GPT 2.6 aceita 12 e Seedream 5.5 aceita 10, contando a base. Se passar disso, tirar as menos importantes e descrever por escrito. Avisar o usuário do que ficou de fora.

## Etapa 3: foto chata (personagem real)

- A referência 1 é sempre a base de argila e o prompt diz "SHAPE LOCK": mesma silhueta, pose, expressão, proporções, anatomia, dobras, enquadramento. Não adicionar, remover ou mover nada, só trocar a argila pelo material real.
- Depois do SHAPE LOCK, listar cada textura e onde vai: "parte do corpo: material, from image N".
- Regra da foto chata: flash direto na câmera, fundo cinza liso, sombra dura, câmera documental reta 50mm, foco total, sem luz épica, sem névoa, sem ângulo maneiro, sem color grading, sem efeitos.
- Gerar no Seedream 5.5 (2K, 4:3) e no GPT 2.6 para comparar. Na experiência do usuário, o Seedream saiu mais realista. Com referências o Seedream saiu bem mais caro (cerca de 140) que o simulado sem elas (40), então simular com as referências incluídas.
- Corpo inteiro: manter o mesmo enquadramento da base (figura completa) e usar proporção vertical. Como o rosto fica pequeno no corpo inteiro, oferecer depois um close do busto, gerado a partir da imagem aprovada, pra garantir pelo e poros no rosto.

## Etapa 4: folha de personagem

- Uma única imagem 16:9 em 4 painéis: busto de frente (grande), busto de perfil (grande), corpo inteiro de frente cortado no pescoço sem cabeça, corpo inteiro de costas com cabeça.
- Motivo: painéis grandes de rosto mantêm pelo e poros; corpo sem cabeça evita um rosto pequeno e borrado como referência.
- Seedream 5.5 com a versão realista aprovada como única referência, 2K, fundo cinza liso, luz neutra uniforme, sem texto.
- Corpo inteiro: se o personagem aprovado já é de corpo inteiro, usar a mesma estrutura, e o painel do busto de frente sai de um close gerado à parte, pra não perder detalhe no rosto.
- Close dos olhos é opcional, em imagem separada. Perguntar se quer.
- Para 4K: upscale criativo, preset `subtle`, 2x, otimizado para foto (cerca de 270 créditos). Avisar que o Seedream 5.5 só vai até 2K.

## Etapa 5: cenário com imperfeições

O cenário é a exceção: NÃO usa a foto chata.

- Prompt em inglês: fotografia extremamente realista, local real, imperfeições naturais, nada limpo nem perfeito de IA, tudo assimétrico e irregular, nada alinhado nem quadrado, sem simetria.
- Cena vazia, sem personagem, com espaço livre no meio do quadro pro personagem entrar depois. Com corpo inteiro, deixar espaço pra uma figura em pé.
- Câmera na altura dos olhos, levemente fora de eixo, 35mm, grão fino, enquadramento assimétrico, luz natural suave, cores reais, sem efeitos fantásticos.
- GPT 2.6, 16:9 (cerca de 80 créditos). Oferecer uma versão 2 com o mesmo prompt.
- Sugerir 3 lugares combinando com o personagem e deixar o usuário escolher. Exemplos usados: templo de pedra em ruínas na montanha (musgo, colunas inclinadas, altar fora do centro com oferendas), acampamento de guerra na neblina (tendas de couro remendadas, estacas tortas, fogueira apagada), salão de madeira rústico.

## Etapa 6 (opcional): vídeo curto

Só quando o usuário pedir. Usar folha de personagem e cenário como referência.

- Seedance 2.5 tem modo rascunho 480p (cerca de 1.000 créditos, 5 s, 9:16) que pode ser finalizado em até 14 dias. Atenção: a finalização em 1080p cobrou o preço cheio (3.950), sem abater o rascunho, e o simulador não prevê esse valor. Avisar isso antes.
- Seedance 2.0 Mini (720p, cerca de 700) é o teste mais barato com referências e som. Kling 2.5 e 2.6 só usam imagem inicial. Kling 3.0 aceita referência de personagem e som.
- Estrutura de prompt de vídeo: estilo, sujeito, ambiente, ação por tempo, ângulo, câmera, iluminação, composição, efeitos, som. Para vários planos, dividir a duração entre eles e dizer "hard cuts".