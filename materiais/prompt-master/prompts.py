from estilos import ESTILOS

# Dados do Prompt Master. Edite aqui e rode: python3 gerar.py
# Campos: id, titulo, quando (quando usar), ferramentas (lista), texto, traducao (opcional), dica (opcional)
# Trechos em [COLCHETES] ou {CHAVES} viram campos destacados no HTML (o que você troca antes de usar).

SECOES = [
  {
    "id": "estilo", "numero": "01", "titulo": "Estilo e cena",
    "resumo": "Muda o estilo de um personagem e monta a cena com olhar de diretor de fotografia.",
    "prompts": [
      {
        "id": "mudanca-estilo", "titulo": "Mudança de estilo de personagem",
        "quando": "Você tem a imagem do personagem e quer outro estilo e outra ação, mantendo quem ele é.",
        "ferramentas": ["Imagem de referência"],
        "texto": """[Pedido] Mude para [Estilo de animação 3d de filme] traços levemente de cartoon mas com texturas e detalhes.

[Descrição da cena] O chaves está deitado no chão com o queixo apoiado na mão, com expressão impressionado pois está vendo o chapolin colorado em miniatura.

[Melhorar composição] Com composições mais profissionais como de um diretor de fotografia: Regra dos terços, proporção áurea, bem como os filmes premiados.

[Iluminação] A luz é realista e cinematográfica da luz de um amanhecer, sempre gravado do lado da sombra, como em um documentário.

[Consistência] Mantenha os personagens. Apenas mude a ação para posição que foi pedido.

[Mais realismo] Quero texturas no personagem, poros na pele, leves imperfeições, textura de roupas desgastadas e brilhos realistas.

[Melhorar estética de câmera] Lente cine f1.8 com aberração cromática.""",
        "dica": "Troque só o estilo e a descrição da cena. Os outros blocos ficam iguais em todos os pedidos.",
      },
      {
        "id": "estilos-artisticos", "titulo": "Banco de estilos artísticos para animação",
        "quando": "Escolha um estilo de referência (massinha, 3D pintado, vetorial, relevo de pedra...) e cole junto do seu pedido.",
        "ferramentas": ["Qualquer gerador de imagem ou vídeo"],
        "texto": "", "estilos": ESTILOS,
        "dica": "Abra o estilo e copie o prompt dele. Depois junte com a descrição da sua cena.",
      },
    ],
  },
  {
    "id": "upscale", "numero": "02", "titulo": "Upscale e retextura",
    "resumo": "Recria a imagem em alta resolução, com pele, tecido e luz de câmera de cinema.",
    "prompts": [
      {
        "id": "upscale-1", "titulo": "Upscale 1: câmera de cinema 35mm",
        "quando": "Cena inteira: personagem e cenário. É o mais direto.",
        "ferramentas": ["Imagem de referência"],
        "texto": """Recrie a imagem em alto resolução, com detalhes e texturas, como se fosse gravado com câmera de cinema e lente com aberração cromática.

Mantenha o mesmo estilo da referência, e mantenha mesma composição e ação, melhorando apenas os detalhes pedidos.

Melhore as texturas no personagem, poros na pele, leves imperfeições, textura na realistas como em um vídeo 4k. Lente 35mm f1.8 com aberração cromática e brilhos.""",
      },
      {
        "id": "upscale-2", "titulo": "Upscale 2: personagem e cenário",
        "quando": "Quando a roupa e o cenário também precisam de textura.",
        "ferramentas": ["Imagem de referência"],
        "texto": """Recrie a imagem, em alta resolução, com detalhes e texturas reais, detalhamento do personagem mantendo a consistência da referência, melhore a textura da roupa e do cenário.

Mantenha a mesma composição, cenário e ação, melhorando apenas os detalhes pedidos.

A luz é realista, sempre gravada do lado da sombra, como em um documentário.

Lente cine 12.8 com aberração cromática.""",
        "dica": "No original está \"12.8\". Provavelmente é f/2.8: confira antes de depender disso.",
      },
      {
        "id": "upscale-3", "titulo": "Upscale 3: rosto do personagem",
        "quando": "Foco no rosto: poros, olhos úmidos, fios de cabelo captando luz.",
        "ferramentas": ["Imagem de referência"],
        "texto": """Enhance facial skin realism while preserving all facial features and expressions, maintain natural texture and pores, improve lighting balance and tone, refine skin color depth without over-smoothing, visible pores, skin texture, small natural imperfections, micro-details, subtle light reflection shine in eyes with natural moisture not tears, flyaway hairs, baby hairs catching light, stray strands at hairline, subsurface scattering, light glowing through skin edges, organic texture, ultra-realistic photo-quality finish""",
        "traducao": """Aprimore o realismo da pele facial enquanto preserva todas as características e expressões do rosto, mantenha a textura natural e os poros, melhore o equilíbrio e o tom da iluminação, refine a profundidade da cor da pele sem suavizar excessivamente, poros visíveis, textura da pele, pequenas imperfeições naturais, micro detalhes, brilho sutil de reflexão da luz nos olhos com umidade natural e não lágrimas, fios soltos de cabelo, baby hairs captando a luz, fios soltos na linha do cabelo, espalhamento subsuperficial, luz brilhando através das bordas da pele, textura orgânica, acabamento ultra-realista com qualidade fotográfica.""",
      },
      {
        "id": "retexture", "titulo": "Upscale / Retexture (modelo)",
        "quando": "Para tirar o \"plastic look\" de IA em pele e roupa, mantendo identidade e composição.",
        "ferramentas": ["Modelo de upscale / retexture"],
        "texto": """Retexturize com fotorrealismo extremo (hiper-realismo 8K). Aplique 'skin texture detail' para revelar poros visíveis, sardas sutis e imperfeições naturais da derme, eliminando o aspecto 'plastic look' de IA. Refine as roupas com 'high-fidelity fabric weave', destacando a trama das fibras, dobras realistas e micro-texturas de tecido. Mantenha 100% da identidade, silhueta, cores e composição original. Corrija artefatos e distorções, preservando o motion blur e a iluminação volumétrica original. Renderização estilo 'Raw Photo' com foco nítido e detalhes táteis.""",
      },
    ],
  },
  {
    "id": "fotos", "numero": "03", "titulo": "Fotos realistas e cenas",
    "resumo": "Põe o personagem em uma situação nova ou abre uma cena em quatro planos de uma história.",
    "prompts": [
      {
        "id": "foto-pessoas", "titulo": "Foto realista de pessoas reais",
        "quando": "Personagem ou pessoa de referência (@img1) em uma ação e cenário novos.",
        "ferramentas": ["Imagem de referência (@img1)"],
        "texto": """Tipo de imagem [Cena de um documentário mostrando animais pré-históricos congelados.]

Descrição da ação ou posição: O mamute da era do gelo da @img1 está congelado

Descrição do cenário: Ele está dentro uma caverna de gelo

Iluminação: A luz é profissional, suave, e muito nítida, levemente escura e dramática

Consistência: Mantendo as proporções do rosto, olhos, boca, formato do corpo e tamanho de cabelo, estilo de pele, e proporção da cabeça com o corpo, exatamente como na referência, com traços fiéis à realidade. Apenas mude a ação para posição que foi pedido.""",
        "dica": "O exemplo do mamute mostra o preenchimento. Troque tipo de imagem, ação e cenário. No original, \"troços fiel\" provavelmente é \"traços fiéis\", ajustado aqui.",
      },
      {
        "id": "cenas-4", "titulo": "Cenas: 4 planos da mesma história",
        "quando": "Uma imagem-base que vira quatro detalhes (geral, over the shoulder, macro, primeiro plano).",
        "ferramentas": ["Imagem de referência"],
        "texto": """Crie 4 imagens verticais 9:16 as quatro imagens devem ficar uma ao lado da outra na horizontal, de detalhes dessa mesma imagem, mostrando detalhes de cada personagem contando uma história.

[HISTÓRIA]:

Quero variação de enquadramentos, planos mais ricos como: plano geral, over the shoulder, planos macro, primeiro plano focado, primeiro plano desfocado. Sem alterar a cena, os personagens devem estar no mesmo ambiente.

Com composições mais profissionais como de um diretor de fotografia: Regra dos terços, proporção áurea, bem como os filmes premiados.

Mantenha os mesmos personagens.

A luz é realista, sempre gravada do lado da sombra, como em um documentário.

Mantenha o estilo da imagem de referência, como se tudo fosse parte de um mesmo filme.

Quero texturas no personagem, detalhes na pele, leves imperfeições, textura na roupa e brilhos realistas. Lente 35mm f1.8 com aberração cromática.""",
      },
    ],
  },
  {
    "id": "consistencia", "numero": "04", "titulo": "Bancos de consistência",
    "resumo": "Gera várias imagens do mesmo personagem, ambiente ou objeto para usar de referência nas próximas gerações.",
    "prompts": [
      {
        "id": "banco-emocao", "titulo": "Banco de emoções",
        "quando": "Expressões diferentes do mesmo personagem, em médio close-up.",
        "ferramentas": ["Imagem de referência"],
        "texto": """Crie várias imagens do personagem, cada uma com uma expressão de um sentimento (diferente, raiva, tristeza, timidez, vergonha, alegria, inocência, medo, ansiedade).

Sempre um médio close-up shot, em todas as imagens.

A luz é realista e cinematográfica da luz de um amanhecer, sempre gravado de lado da sombra, como em um documentário.

Mantenha os personagens, proporção e formatos bem fiéis. Apenas mude a ação para a posição que foi pedida e o estilo de animação 3D detalhado com texturas.

Quero texturas no personagem na pele, leves imperfeições, textura na roupa e brilhos realistas. Câmera alexa com lente 35mm f1.8 com aberração cromática.
Fundo branco""",
        "dica": "No original estava \"Fundo banco\"; corrigido para \"Fundo branco\".",
      },
      {
        "id": "banco-rosto", "titulo": "Banco de ângulos do rosto",
        "quando": "Rosto de frente, costas, lado, de cima e de baixo.",
        "ferramentas": ["Imagem de referência"],
        "texto": """Crie várias imagens do personagem, cada uma pegando um ângulo diferente do rosto (de frente, de costas, de lado, de cima, de baixo).

Sempre um médio close-up shot, em todas as imagens.

A luz é realista e cinematográfica da luz de um amanhecer, sempre gravado de lado da sombra, como em um documentário.

Mantenha os personagens, proporção e formatos bem fiéis. Apenas mude a ação para a posição que foi pedida e o estilo de animação 3D detalhado com texturas.

Quero texturas no personagem na pele, leves imperfeições, textura na roupa e brilhos realistas. Câmera alexa com lente 35mm f1.8 com aberração cromática.
Fundo branco""",
      },
      {
        "id": "banco-corpo", "titulo": "Banco de ângulos do corpo",
        "quando": "Corpo inteiro de frente, costas, lado, de cima e de baixo.",
        "ferramentas": ["Imagem de referência"],
        "texto": """Crie várias imagens do personagem, cada uma pegando um ângulo diferente de corpo inteiro (de frente, de costas, de lado, de cima, de baixo).

Sempre um full body shot, em todas as imagens.

A luz é realista e cinematográfica da luz de um amanhecer, sempre gravado de lado da sombra, como em um documentário.

Mantenha os personagens, proporção e formatos bem fiéis. Apenas mude a ação para a posição que foi pedida e o estilo de animação 3D detalhado com texturas.

Quero texturas no personagem na pele, leves imperfeições, textura na roupa e brilhos realistas. Câmera alexa com lente 35mm f1.8 com aberração cromática.
Fundo branco""",
      },
      {
        "id": "folha-4-colunas", "titulo": "Folha de referência em 4 colunas",
        "quando": "Uma folha de personagem 16:9 com frente, laterais e costas.",
        "ferramentas": ["Texto ou imagem de referência"],
        "texto": """Crie uma folha de referência profissional de personagem de um [PERSONAGEM]. Ele apresenta [DESCRIÇÃO]. Fundo branco.
Organize em quatro colunas verticais, cada uma mostrando uma visão de corpo inteiro de um ângulo diferente.

Colunas (da esquerda → direita):
Coluna 1: vista frontal (corpo inteiro)
Coluna 2: vista lateral direita (corpo inteiro)
Coluna 3: vista lateral esquerda (corpo inteiro)
Coluna 4: vista de costas (corpo inteiro)

Aspect ratio: 16:9""",
      },
      {
        "id": "folha-personagem-4-paineis", "titulo": "Folha de referência de personagem em 4 painéis",
        "quando": "Personagem já criado (imagem 1) que precisa de folha: busto de frente, busto de perfil, corpo de frente sem cabeça e corpo de costas.",
        "ferramentas": ["Imagem de referência (imagem 1)"],
        "texto": """Folha de referência de personagem do mesmo personagem exato da imagem 1, em uma única imagem 16:9 dividida em 4 painéis limpos, sobre um fundo cinza liso e uniforme, com luz suave e neutra, sem sombras no fundo, sem texto e sem legendas.

Painel 1 (grande): busto do personagem de frente, cabeça e ombros, rosto totalmente visível, com todos os detalhes do rosto em foco nítido.

Painel 2 (grande): busto do mesmo personagem de perfil, voltado para a esquerda, mostrando o perfil completo do rosto e da cabeça em foco nítido.

Painel 3: corpo inteiro de frente, cortado na altura do pescoço, sem a cabeça, mostrando o corpo, a roupa, os acessórios, as mãos e os pés, e qualquer objeto que ele carregue, em foco nítido.

Painel 4: corpo inteiro de costas, com a cabeça, mostrando as costas completas, a roupa, os acessórios, o que ele carregar e os pés, em foco nítido.

Mantenha cada material, cor, textura e acessório idênticos aos da imagem 1. Qualidade de foto documental realista, sem ilustração e sem efeitos.""",
        "dica": "Serve para qualquer personagem: criatura, pessoa, robô ou animal. Os detalhes vêm da imagem 1, então não descreva traços físicos no prompt.",
      },
      {
        "id": "banco-ambiente", "titulo": "Banco de ambiente",
        "quando": "O mesmo cenário em vários ângulos, sem personagem.",
        "ferramentas": ["Imagem de referência"],
        "texto": """Crie várias imagens do ambiente, cada uma pegando um ângulo diferente de câmera (de frente, de fundo, lateral, superior, inferior).

Sempre long shot, em todas as imagens.

A luz é realista e cinematográfica da luz de um amanhecer, sempre gravado de lado da sombra, como em um documentário.

Mantenha o mesmo ambiente, proporção e formatos bem fiéis. Apenas mude os ângulos.

Quero texturas, leves imperfeições, textura e brilhos realistas. Câmera alexa com lente 35mm f1.8 com aberração cromática.
Retire os personagens da cena""",
      },
      {
        "id": "banco-objeto", "titulo": "Banco de objeto",
        "quando": "Um objeto (arma, veículo, adereço) em vários ângulos, em fundo branco.",
        "ferramentas": ["Imagem de referência"],
        "texto": """Crie várias imagens deste [OBJETO], cada uma pegando um ângulo diferente de câmera (de frente, de fundo, lateral, superior, inferior).

Sempre long shot, em todas as imagens.

A luz é realista e cinematográfica da luz de um amanhecer, sempre gravado de lado da sombra, como em um documentário.

Mantenha o mesmo [OBJETO], proporção e formatos bem fiéis. Apenas mude os ângulos.

Quero texturas, leves imperfeições, textura e brilhos realistas. Câmera alexa com lente 35mm f1.8 com aberração cromática.
Retire os personagens da cena e deixe o fundo branco.""",
      },
      {
        "id": "ficha-2x2", "titulo": "Ficha 2×2 com produto (estilo UGC)",
        "quando": "Pessoa ou avatar segurando um produto, em 4 painéis numa só imagem 9:16.",
        "ferramentas": ["Avatar + imagem do produto"],
        "texto": """GERAR UMA IMAGEM VERTICAL 9:16 CONTENDO UMA GRADE 2x2 — FICHA DE REFERÊNCIA DE PERSONAGEM.

O resultado DEVE ser uma única imagem visualmente dividida em 4 painéis retangulares iguais, dispostos em um layout 2x2 (como uma ficha de referência de revista/pôster de personagem). Cada painel mostra a MESMA pessoa em uma pose diferente.

ELENCO (mesma pessoa em todos os 4 painéis): {avatar}

PRODUTO: "{nome do produto}"

PAINEL 1 — SUPERIOR ESQUERDO: Retrato em close-up. O rosto preenche o painel, detalhes nítidos, olhar direcionado diretamente para a câmera, luz natural quente, expressão neutra e amigável.

PAINEL 2 — SUPERIOR DIREITO: Foto da cintura para cima. A pessoa segura o produto naturalmente na altura do peito. Rosto visível e nítido, leve sorriso.

PAINEL 3 — INFERIOR ESQUERDO: Foto de corpo inteiro em um ângulo de 3/4. Produto segurado na mão, pose casual e relaxada, rosto claramente visível.

PAINEL 4 — INFERIOR DIREITO: Perfil lateral, corpo inteiro. Produto posicionado lateralmente, com as mesmas roupas dos outros painéis.

REQUISITOS OBRIGATÓRIOS:

• A imagem final deve conter 4 painéis em um layout de grade 2x2 (NÃO 4 imagens separadas, NÃO uma única pose)

• A MESMA pessoa deve aparecer em todos os painéis, rosto, cabelo, roupas e tom de pele idênticos

• Todos os rostos devem ser NÍTIDOS e claramente identificáveis, sem desfoque ou bokeh

• Iluminação natural e quente consistente em todos os painéis

• Separação sutil e limpa entre os painéis (linha fina ou pequeno espaço)

• Sem rótulos de texto, legendas, marcas d'água ou números nos painéis

• Estética UGC fotorrealista de iPhone em todos os painéis

Esta grade será usada como referência de personagem de vários ângulos, os rostos DEVEM ser nítidos e consistentes para que as gerações futuras possam identificar a identidade.""",
      },
      {
        "id": "sheet-5-vistas", "titulo": "Character sheet: 5 vistas em fundo cinza",
        "quando": "Folha de produção completa (rosto, perfil, corpo de frente e de costas, olhos em macro).",
        "ferramentas": ["Imagem de referência"],
        "texto": """CHARACTER SHEET | 5 VISTAS | FUNDO CINZA

Create a professional, ultra-detailed character reference sheet featuring the exact same character in five distinct views, arranged in a clean, organized layout on a uniform neutral gray background.

**LAYOUT — 5 VIEWS:**

1. **FRONT FACE PORTRAIT:** Head and shoulders, perfectly frontal view, face looking directly at the camera, neutral expression, symmetrical facial features, eyes clearly visible.

2. **SIDE PROFILE PORTRAIT:** Head and shoulders, perfect 90-degree side profile, looking straight ahead, clearly showing the forehead, nose, lips, chin, jawline, ears, and facial silhouette.

3. **FULL BODY — FRONT VIEW (NO HEAD):** The character's body from the neck down to the feet, cropped at the neck so that the head and face are NOT visible in this view, standing upright in a natural neutral pose, facing directly toward the camera, arms slightly separated from the torso, feet visible, anatomically accurate proportions.

4. **FULL BODY — BACK VIEW:** The exact same character seen directly from behind, entire figure from head to toe, standing upright in the same neutral pose, with the back of the head fully visible showing the complete hairstyle from behind, plus the clothing, body proportions, and all back details.

5. **EXTREME CLOSE-UP OF THE EYES:** Extremely detailed macro close-up of both eyes, revealing iris patterns, pupils, eyelashes, eyelids, skin texture, subtle reflections, and realistic eye anatomy.

**CHARACTER CONSISTENCY:**

All five views must depict the exact same individual. Preserve identical facial identity, bone structure, eye shape, eye color, skin tone, hairstyle, hair color, age, body proportions, clothing, accessories, and distinctive characteristics across every view. The side profile must accurately match the frontal portrait. The full-body views must correspond precisely to the body, clothing, accessories and hairstyle of the same character shown in the portraits. The FRONT FACE PORTRAIT is the main and most detailed reference of the face and must be the sharpest, closest and best-lit view of the sheet; the face must be identifiable only through the portraits and the eyes close-up, never through the full-body front view.

**VISUAL STYLE:**

Photorealistic, ultra-high detail, realistic skin texture, natural pores, individual hair strands, physically accurate materials, anatomically correct proportions, professional character design reference photography, high-end studio photography, sharp focus, realistic lighting, 8K detail.

**BACKGROUND AND LIGHTING:**

Uniform neutral gray seamless studio background, matte gray surface, no gradients, no scenery, no props. Soft, balanced studio lighting, subtle shadows, consistent color temperature, neutral white balance, even illumination across all five views.

**COMPOSITION:**

Five clearly separated panels in a single horizontal character reference sheet, aligned in a precise grid with consistent spacing. Each view must be fully visible, correctly framed, and free from overlap. Portraits must not be cropped incorrectly. The full-body front view must show the body from the neck down to the feet, with NO head and NO face visible; the full-body back view must show the entire figure, including the back of the head and the feet. Eye close-up must be large enough to reveal intricate details.

**STRICT REQUIREMENTS:**

No different characters, no facial identity changes, no alternate outfits, no head or face visible in the full-body front view, no extra limbs, no duplicated body parts, no distorted anatomy, no inconsistent hairstyles, no perspective distortion, no text, no labels, no watermarks, no decorative elements. Maintain strict identity consistency across all five views.

Professional character turnaround sheet, clean production-ready reference, designed for AI image generation, character replacement, animation, and cinematic video production.""",
        "dica": "No corpo inteiro de frente a cabeça fica de fora de propósito: o rosto vem só dos retratos, principalmente o frontal, que é o mais próximo e nítido da folha. No corpo inteiro de costas a cabeça aparece, para mostrar o cabelo por trás.",
      },
    ],
  },
  {
    "id": "animacao", "numero": "05", "titulo": "Animação e vídeo",
    "resumo": "Transforma imagens em prompts de vídeo e deixa o ChatGPT ou o Gemini trabalhando como especialista.",
    "prompts": [
      {
        "id": "anim-veo3", "titulo": "Prompt de animação para o Veo 3 (JSON)",
        "quando": "Você tem a imagem pronta e quer o prompt em inglês para animar.",
        "ferramentas": ["ChatGPT ou Gemini", "Veo 3"],
        "texto": """Faça o prompt detalhado em inglês para animar esta cena de referência com o VEO 3. Nas características de som, colocar: "no voice and no music, just sound effects and environment sound". Quero o prompt em JSON""",
        "dica": "Coloque a imagem de referência no ChatGPT ou no Gemini e cole este texto.",
      },
      {
        "id": "extrair-elementos", "titulo": "Extrair elementos de cena",
        "quando": "Quer reaproveitar só estilo, luz e ambientação de um prompt, sem personagem nem cenário.",
        "ferramentas": ["ChatGPT ou Gemini"],
        "texto": """Extraia deste prompt apenas o estilo de animação, a iluminação e a ambientação, retire o personagem e o ambiente do prompt:

[Lighting] The light is realistic and cinematic, like the light of dawn, always filmed from the shadow side, as in a documentary.

[More realism] Slight imperfections, texture of worn clothing, metal with some rust, and realistic highlights.

[Improved camera aesthetics] F1.8 cine lens with chromatic aberration.""",
        "dica": "O trecho abaixo da primeira linha é o exemplo. Troque pelo prompt de onde quer extrair.",
      },
      {
        "id": "criador-cenas", "titulo": "Criador de prompts para cenas a partir de textos",
        "quando": "Vira o chat em um especialista: você manda um texto e ele devolve 4 prompts cinematográficos.",
        "ferramentas": ["ChatGPT ou Gemini"],
        "texto": """Agora você é um especialista na criação de prompts para cenas de um vídeo. Quero que em todos os prompts que você gerar daqui pra frente tenha: o estilo da imagem, o sujeito caso tenha, o ambiente, ângulo de câmera, câmera, iluminação, composição e efeitos visuais. Vou te enviar um texto e quero que você crie roteiros de cenas cinemáticas (prompts) prontos para gerar animações com IA com ou sem personagem na cena.

Quero 4 versões de prompts em português. Quero que deixe esta estrutura pronta para quando eu mandar um próximo texto você já faça a mesma coisa. Você me entendeu?""",
        "dica": "Cole uma vez no começo da conversa. Depois é só mandar os textos.",
      },
      {
        "id": "engenheiro-video", "titulo": "Engenheiro de prompts para vídeos",
        "quando": "Vira o chat em um especialista: você manda uma imagem e ele devolve o prompt da animação, com movimento de câmera.",
        "ferramentas": ["ChatGPT ou Gemini"],
        "texto": """Agora você é um especialista na criação de prompts para animação de imagens. Quero que em todos os prompts que você gerar daqui pra frente tenha: o estilo da imagem, o sujeito caso tenha, o ambiente, ângulo de câmera, câmera, iluminação, composição e efeitos visuais. Quero a animação da câmera.

Quero que toda vez que eu enviar uma imagem você faça um prompt da animação da cena usando as referências indicadas.""",
        "dica": "Cole uma vez no começo da conversa. Depois é só mandar as imagens.",
      },
      {
        "id": "personagem-fala", "titulo": "Animação de personagem com fala",
        "quando": "Personagem falando em português do Brasil, com câmera se aproximando.",
        "ferramentas": ["Gerador de vídeo com áudio (Veo 3)"],
        "texto": """O [URSO] SENTA NA CADEIRA COM EXPRESSÃO TRISTE E FALA EM [PORTUGUÊS BRASIL] [DESABAFANDO]:

"EU NÃO AGUENTO MAIS, NINGUÉM ME RESPEITA NESSA FLORESTA."

A CÂMERA VAI SE APROXIMANDO LENTAMENTE DO [URSO] DE FORMA CINEMATOGRÁFICA.

[PROMPT NEGATIVO]
NÃO TEM LEGENDA, NÃO TEM TRILHA SONORA, NÃO TEM MÚSICAS, NÃO TEM FALAS QUE NÃO ESTÃO NO PROMPT.""",
        "dica": "Troque o personagem, a emoção, a fala e o movimento de câmera. Mantenha o prompt negativo.",
      },
    ],
  },
]

# Padrões que se repetem nos prompts: viram a "cola rápida" do topo da página.
BLOCOS_FIXOS = [
  ("Luz", "A luz é realista e cinematográfica da luz de um amanhecer, sempre gravado do lado da sombra, como em um documentário."),
  ("Composição", "Composições mais profissionais como de um diretor de fotografia: regra dos terços, proporção áurea, bem como os filmes premiados."),
  ("Realismo", "Quero texturas no personagem, poros na pele, leves imperfeições, textura de roupas desgastadas e brilhos realistas."),
  ("Câmera", "Câmera Alexa com lente 35mm f1.8 com aberração cromática."),
  ("Consistência", "Mantenha os personagens, proporção e formatos bem fiéis. Apenas mude a ação para a posição que foi pedida."),
]
