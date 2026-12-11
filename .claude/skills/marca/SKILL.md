---
name: marca
description: Skill /marca (design system e análise de marca). Use SEMPRE que o dono digitar /marca, pedir "marca", "novo cliente", "novo produto", "criar design system" ou "analisar a marca", ou quando ele falar de um cliente, produto ou dele mesmo e mencionar site, Instagram, manual de identidade, apresentação, materiais, prints, vídeos ou links de referência, ou pedir auditoria, diagnóstico, plano de conteúdo, campanha, posts, vídeos, apresentação, "um estilo novo" ou um design system para uma marca. Analisa o material, monta a base de conhecimento (perfil, voz, pilares), cria o design system da marca (a partir do material e das referências) e produz o que o cliente pediu.
---

# /marca: design system e análise de marca. Material → base de conhecimento → design system → produção

**Ideia:** o que o cliente tiver (pouco ou muito) vira uma **base de conhecimento** dele. Dela sai, quando a marca precisa produzir vídeo ou peças, o **design system** próprio. Em cima dos dois, produzimos o que ele pediu. A auditoria não é o fim, é o subsídio. Serve para pessoa física, empresa, e para o próprio dono (portfólio e propostas dele).

**Três jeitos de usar** (escolha pelo pedido; os passos são os mesmos): (a) só análise e plano de conteúdo (passos 1 a 4, 6 e 7); (b) só design system a partir de referências que o dono mandou, sem auditoria (passos 1, 2, 5 e 7); (c) o caminho completo para um cliente ou produto novo (todos). Esta skill reúne o que antes eram `auditoria-de-marca` e `criar-design-system`.

Inspirada (ideias, não cópia) em skills MIT: `social-media-skills/skills` (brand-profile, voice-builder, content-pillars) e `charlie947/social-media-skills` (about-me/voice). Adaptada às regras do `CLAUDE.md`.

## Regras

- **Nunca inventar.** Dado que não veio do material ou do dono fica `não informado` ou `hipótese (confirmar)`. Nada de números, clientes, prêmios ou depoimentos inventados.
- **Citar a fonte** de cada achado (site, página, post, slide). Confiança: alta (visto), média (inferido), baixa (hipótese).
- **Falar com o dono, não com o cliente.** O dono decide; a skill rascunha. Mostrar e esperar aprovação (diagnóstico, plano, frases de efeito, escolhas de estilo) antes de produzir em definitivo.
- **Nada publicado, enviado ou gasto sem ordem.** Sem IA paga (Magnific etc.): prompt para o dono gerar, conforme o `CLAUDE.md`.
- Sem travessão em textos que o cliente vai ler; sem ponto final em legendas; limpo e premium.
- Dados sensíveis do cliente ficam em `clientes/<slug>/` (material bruto em `entrada/`, ignorado pelo Git). Não colocar em serviço externo.

## Fluxo

### 1. Entrada: o que o cliente tem?

Pergunte só o que faltar, em lote curto: nome, quem é (pessoa ou empresa), **o que ele pediu** (veja passo 6; pode ser indefinido), e o que há de material: site, redes (@), manual de identidade, apresentações, logos, fotos, vídeos, textos e falas, concorrentes que admira. **Material parcial é normal**: audite o que houver e liste o que falta.

Crie `clientes/<slug>/` copiando `clientes/_modelo/`. Coloque arquivos em `clientes/<slug>/entrada/`.

### 2. Coletar e ler o material

- **Site/links:** buscar as páginas (início, sobre, serviços/produtos, contato, blog) com o leitor de páginas; se a rede bloquear o host, avisar o dono e pedir prints/PDF.
- **PDFs, manual, apresentações:** ler o texto e **olhar as páginas como imagem** (cores, tipografia, logo, grid). Anotar cores (hex), fontes, regras de uso do logo.
- **Redes:** perfis e posts que o dono enviar (prints/links). Não dá para ver métricas sem acesso: não inventar; pedir os números ou exportação.
- **Vídeo/áudio de fala:** transcrever com a skill `whisper` (serve de amostra de voz).
- Se a marca for produzir vídeo ou peças com identidade própria, anote desde já o que serve ao design system (cores medidas, fontes, logo, fotos, movimento das referências): é o ponto de partida do passo 5.

### 3. Auditar (por área, só o que há material)

Para cada área: o que existe, nota 0 a 10 (ou `não analisado`), forças, lacunas, evidência. Áreas:

1. **Negócio e oferta:** o que faz, para quem, o que vende, diferencial, provas (cases, números reais), preço/ticket se informado.
2. **Posicionamento e mensagem:** promessa, clareza em 5 segundos, ponto de vista, consistência entre canais.
3. **Identidade visual:** logo, cores, tipografia, fotos, grid, consistência entre site, redes e apresentações; acessibilidade (contraste, tamanhos).
4. **Site:** estrutura, clareza do CTA, prova social, velocidade percebida, mobile, SEO básico visível (títulos, descrições).
5. **Apresentações e materiais gráficos:** narrativa, hierarquia, excesso de texto, qualidade das imagens.
6. **Voz:** extraída de textos/falas reais (veja `modelos/voz.md`), sempre com citações; nunca por adjetivos soltos.
7. **Redes sociais:** perfil (bio, link, destaque), formatos usados, frequência, linha editorial, engajamento se houver dado, o que funciona.
8. **Concorrência e referências:** 3 a 5 nomes, o que fazem de bom, onde o cliente pode se diferenciar.
9. **Público:** quem compra/segue, dores, desejos, objeções (do material; o resto é hipótese).

### 4. Montar a base de conhecimento

Preencha, em `clientes/<slug>/`:

- `BASE.md` (a partir de `modelos/base.md`): perfil da marca (quem é, oferta, público, posicionamento, provas), identidade visual medida, **o que NÃO fazer** (palavras proibidas, alegações, temas, concorrentes), lacunas de material.
- `VOZ.md` (de `modelos/voz.md`): 5 a 7 assinaturas com citação. Com menos de 3 amostras, confiança baixa e dizer isso.
- `PILARES.md` (de `modelos/pilares.md`): 3 a 5 **temas** (não formatos). Cada um precisa ser: da marca (ownable), relevante ao público, estratégico, e render 10+ ideias. Um pilar assinatura; no máximo um de conversão.
- `AUDITORIA.md` (de `modelos/auditoria.md`): notas, evidências, diagnóstico (forças, lacunas, oportunidades) e as 5 prioridades.

**Mostre ao dono o resumo (1 página) e peça aprovação** antes de produzir.

### 5. Design system da marca (se ela vai produzir vídeo ou peças com identidade própria)

**Decida com o dono:** a marca precisa de um design system novo, usa um que já existe (`design-systems/`, skill `design-systems`) ou fica só com o plano? Cada design system é **único**: não herde nada de outro, a menos que ele peça, e nunca misture elementos de design systems diferentes numa peça.

**Ponto de partida:** a identidade medida na `BASE.md` (cores em hex, fontes, logo, fotos, tom) mais as referências que o dono mandar (imagens, vídeos, prints, links). Sem auditoria prévia, parta só das referências e pergunte o que faltar: nome do design system, para que peças (Reels, YouTube, carrossel...) e **o que exatamente copiar** (clima geral? só as cores? o movimento?).

**Regras do dono para esta marca:** pergunte e registre na ficha desde a etapa 1 as escolhas de fonte, cor, pontuação e movimento que ele já tem em mente, e o que ele NÃO gosta. Nada vale só na memória de uma sessão: o que ele decidir vai para `DESIGN-SYSTEM.md`.

**Logos, fontes e fotos:** peça os arquivos originais. Nunca redesenhe nem vetorize o logo de uma referência de terceiros; referências são só inspiração de estilo, sem copiar arte de outras marcas.

**Analisar as referências**
- **Imagem:** olhe com a ferramenta de leitura de imagens. Extraia as cores reais por medição, não "a olho" (Python com Pillow: reduza a imagem e agrupe as cores dominantes; instale `pillow` num venv se faltar). Anote proporção das margens, peso e escala da tipografia, tratamento de foto (contraste, grão, vinheta), elementos gráficos (fios, formas, ícones).
- **Vídeo:** use `ffmpeg`.
  - Quadros ao longo do tempo: `ffmpeg -i ref.mp4 -vf "fps=2,scale=540:-1" frames/%03d.png`.
  - Cortes e transições: `-vf "select='gt(scene,0.3)',showinfo"` para achar os cortes; depois extraia **todos os quadros** em volta de cada corte para ver o tipo (corte seco, fade, wipe, zoom, flash...) e a duração em quadros.
  - Movimento: compare quadros consecutivos para estimar velocidade e curva (entra rápido e desacelera? linear? elástico?). Isso é estimado a partir de quadros amostrados, nunca exato: confirme comparando seu resultado com a referência lado a lado.
  - Legendas/texto na tela: estilo, posição, como as palavras entram e saem.
  - Áudio, se houver fala: transcreva (skill `whisper`) só se ajudar a entender o ritmo.
- **Tipografia:** identifique a família mais próxima entre as do Google Fonts (via `@remotion/google-fonts`) e **proponha** ao dono; se ele tiver os arquivos da fonte, use-os.

**Construir a partir do modelo**
1. Copie `design-systems/_modelo/` para `design-systems/<nome>/` e crie a estrutura do contrato (`design-systems/README.md`).
2. Preencha `tokens.ts` (cores, tipografia, espaço, raios, sombras), `fonts.ts`, `movimento.ts` (curvas e velocidades **medidas**), `README.md` (brand book) e `DESIGN-SYSTEM.md` (ficha, com as seções "Proibido" e "O que evita cara de template" preenchidas para esta marca).
3. Crie os componentes e os **efeitos próprios** (`components/`, `efeitos/`): transições, legenda do dia a dia e de destaque, terceiro de nome, números, fecho. Pode se inspirar na estrutura do `cfdesigner`, mas o visual e o movimento vêm do material e das referências, não dele.
4. Crie `composicoes.tsx` com exemplos e registre em `src/Root.tsx`.

**Aprovar por etapas (não entregue tudo de uma vez)**
1. Cores + tipografia + um quadro de componentes, em imagem → aprovação.
2. Movimento e transições, em um vídeo curto de teste (renderize de verdade) → aprovação.
3. Legendas: **4 opções em imagem**, o dono escolhe, depois você implementa.
4. Terceiro de nome, números, fecho.
Ajuste a cada retorno. Escolhas dele viram regra na `DESIGN-SYSTEM.md`, inclusive o que ele NÃO gosta.

**Qualidade de cada quadro:** toda peça passa pela **auditoria de quadro** da skill `producao-de-video` (passa/falha: rosto livre, zona segura do 9:16, contraste, hierarquia, alinhamento, entrelinha, pontuação, proibido, inclinação) antes de ser mostrada. Confira também a lista "O que evita cara de template" da ficha.

**Fechar:** `npm run lint`, renderize os exemplos, atualize a tabela da skill `design-systems` e `design-systems/README.md`, commit no `main`. Diga ao dono o que veio de cada referência e o que ficou como suposição.

### 6. Produzir o que o cliente pediu

Foque no pedido. Se ele não pediu nada específico, **sugira 2 a 3 caminhos** e deixe o dono escolher. Rotas:

| Pedido | Como |
| --- | --- |
| **Plano/calendário de conteúdo** | `modelos/plano-conteudo.md`: objetivo, pilares, plataformas, cadência, 30/60/90 dias, 12 a 30 ideias com gancho, formato, pilar e CTA. |
| **Campanha de design para Instagram** (posts, carrosséis, stories) | Briefing de campanha (ideia central, pilares, peças, textos com a voz do cliente). Produzir como imagens no Remotion (`remotion still`) usando o design system do cliente ou um novo (passo 5); ou pacotes de textos e layout para o dono. |
| **Vídeos** (Reels, Shorts) | Roteiro curto com gancho nos 3 primeiros segundos; se há vídeo bruto, skill `plano-de-edicao`; produção com `producao-de-video` e `legendas`. |
| **Apresentação da marca** | Estrutura narrativa (problema, solução, prova, oferta, próximo passo) e produção com a skill de apresentações disponível (`pptx`) ou página. |
| **Imagens/b-roll gerados por IA** | **Só o prompt** (formato, duração, enquadramento, o que evitar, onde entra). O dono gera e manda o arquivo. |
| **Proposta/portfólio do próprio dono** | Mesma base aplicada ao CFDesigner (use o design system `cfdesigner`). |

Cada peça: referenciar o pilar e a voz da base; mostrar prévia ao dono; só então renderizar final.

### 7. Entregar e arquivar

**Formato do dono: sempre os dois.** Ele lê o documento para saber o que será preciso e trabalha melhor com o que é visual.

1. **Relatório editável (Doc):** diagnóstico, base do cliente, plano e o que precisa do cliente. Texto direto, sem enfeite.
2. **Página visual (Artifact, via `action: quickstart` e skill `artifact-design`):** o mesmo conteúdo para ver de relance: notas por área em barras ou medidor, paleta e tipografia medidas, linha do tempo 30/60/90, pilares como cartões, calendário de ideias, e **o que mudar, mostrado visualmente** (antes e depois, mockups simples, exemplos de peças). Respeitar o visual limpo e premium; usar o design system da marca (ou o do dono) nas cores.
3. Resumo curto no chat, com os dois links. Os arquivos de `clientes/<slug>/` continuam sendo a fonte; se o dono mudar algo no Doc, reler e atualizar.

Atualize `BASE.md` com o que aprendeu. Salve no `main` (regra do dono); nunca versionar vídeos nem material bruto.

## Checklist de qualidade

- Cada afirmação tem fonte ou está marcada como hipótese.
- Lacunas de material listadas, com o que pedir ao cliente.
- Pilares são temas, não formatos; voz com citações.
- A produção cobre o que foi pedido, nada a mais; texto de apoio pequeno e discreto.
- Nenhum rosto coberto por gráfico; nenhuma mistura de design systems.
- Se houve design system novo: etapas aprovadas, regras do dono registradas na ficha, seções "Proibido" e anti-template preenchidas, auditoria de quadro rodada, índices atualizados.
