# Checklist do projeto

**No começo de cada sessão e quando fizer sentido, lembre o dono do que está aberto** (ele pediu, porque pode esquecer). Ao concluir um item, marque `[x]`. Cada item diz quem faz: **[dono]** ou **[Claude]**.

## Feito

### Base do repositório

- [x] Remotion configurado e vídeo de teste removido
- [x] Repositório renomeado para `cf-studio` (remoto, ambiente e script de preparação ajustados)
- [x] Repositório reorganizado como "master": design systems independentes, `tecnicas/`, `producoes/`, `CLAUDE.md` com as regras do dono

### Design system CFDesigner

- [x] Tokens, componentes, logos, fotos e brand book (vindos do artefato do claude.ai)
- [x] Legendas: dia a dia (Montserrat, contorno fino, sem tarja) e frase de efeito (Título de cinema), **sem ponto final**
- [x] 10 efeitos de movimento (terceiro de nome, contador, câmera, clarão, cortina, granulado...) e fecho discreto com o logo
- [x] Barras de REC/timecode desligadas por padrão
- [x] 5 gráficos do vídeo C01 (checklist, ícone com rótulo inclinado 25°/25° virado para o centro, palavra riscada, tela + rosto, fecho simples), aprovados pelo dono. Regra: nunca na frente de rostos

- [x] **Telas de fundo `FundoCF`** (6 variantes em bronze `#8a6a2a`: grade, órbitas e bokeh, visor, timeline, losangos, pontos), pedidas pelo dono para vídeos explicativos/passo a passo. Uma variante diferente por cena. Guia em `design-systems/cfdesigner/docs/fundos.md`, exemplo `CFDesigner-Fundos-Exemplo`

### Ferramentas e skills

- [x] Whisper instalado (transcrição em português, só CPU) e script de transcrição
- [x] Skills: `producao-de-video`, `design-systems`, `criar-design-system`, `legendas`, `whisper`
- [x] HyperFrames avaliado: não instalado (conflita com o Remotion); virou inspiração para os efeitos

### Design system CERTI

- [x] Etapa 4: números sobre a imagem (identidade do A) e fecho A com logo menor (440 px), escolhas do dono. **Design system CERTI completo**
- [x] Frase de efeito do CERTI: estilo C "leve e pesado" (escolha do dono), testada com fala com pausas passando por Whisper e sugeridor
- [x] Etapa 3: legenda do CERTI feita (estilo A em caixa alta, escolha do dono), testada com fala sintética transcrita pelo Whisper
- [x] Etapa 2 aprovada e no `main`: movimento e transições medidos (site e institucional), terceiro de nome e vídeos de teste
- [x] Etapa 1 aprovada: cores medidas do logo, Nunito Sans, logo com fundo transparente, componentes base, brand book e ficha
- [x] Decisões do dono: texto branco sobre as cores, Nunito Sans em tudo, cantos e sombras opção B
- [x] Logos: vertical (colorido e negativo) fornecidos; horizontal negativo e símbolo derivados dos arquivos do dono

## Próximos passos

### Portfólio do Carlos e showreel (site em `sites/portfolio-carlos/`, roteiro em `producoes/showreel-carlos/ROTEIRO.md`)

- [x] Site no ar em prévia: capa, faixa, expertise com carrossel e imagens, contato só com e-mail, sequência CFDESIGNER no scroll
- [ ] **[dono]** Garimpar 2 ou 3 dos melhores trabalhos de cada categoria e mandar (arquivo ou link aberto): aerografia e artes antigas; 3D e animação 2D; vinhetas e motion; institucionais para empresas; cinematográficos; trabalhos com IA
- [ ] **[dono]** Confirmar o tamanho do showreel (2:00) e o roteiro
- [ ] **[dono]** Gravar: locações em Florianópolis (você na câmera nos blocos 1, 3 e 4) e a voz em estúdio dos outros blocos
- [ ] **[Claude]** Storyboard visual do showreel com o material (mostrar e esperar aprovação antes de montar)
- [ ] **[dono]** Mandar os links reais dos projetos 04 a 06 do site (título e uma frase de cada)
- [ ] **[Claude]** Trocar o showreel placeholder do site pelo vídeo final (MP4 fora do Git)

### Ruaria Skateparks: design system, site, proposta e plano de conteúdos

- [x] **[Claude]** Base do cliente (`clientes/ruaria-skate-parks/`: BASE, VOZ, PILARES, AUDITORIA, BRIEFING, POSICIONAMENTO, PRECIFICACAO-INTERNA) e design system `ruaria` (paleta com azuis do briefing, Anton, linha técnica, sombra nos títulos, fotos de apoio, templates T1 a T4 em duas versões, home v0.2 e Noite com versão para celular)
- [x] **[Claude]** Levantamento para a equipe (`design-systems/ruaria/html/levantamento-ruaria.html`) e proposta comercial (`proposta-ruaria.html`), a R$ 80 por hora
- [ ] **[dono]** Mandar o levantamento para a Ruaria (arquivo HTML, abrir no Chrome) e trazer as respostas: obras (tipo, cidade, ano, área), depoimentos, material, canais
- [x] **[dono]** Tipo e cidade da pista da home: é o Skatepark Don Braga (condomínio / pousada, Florianópolis, projeto de 2024); caderno de desenhos em vetor recebido e planta de obstáculos aplicada na home
- [ ] **[dono]** Confirmar se é condomínio ou pousada (hoje a ficha diz "condomínio / pousada"), a área da pista e se podemos citar o nome do cliente; fotos originais em alta
- [x] Origem das 8 fotos de apoio: banco de imagens (dono, 11/12/2026). Provisórias: trocar por fotos reais dos skatistas da Ruaria conforme o dono for recebendo
- [ ] **[dono]** (opcional) Dizer qual banco e plano, para registrar a licença; ir trocando as fotos de banco por fotos da equipe
- [ ] **[dono]** Decisões da proposta: deslocamento fora de Florianópolis
- [ ] **[dono]** Aprovar a frase "Onde tem Ruaria, tem projeto perfeito" como assinatura pública
- [ ] **[Claude]** Plano de conteúdos de 30 dias e esqueleto de YouTube e site, depois do levantamento respondido
- [ ] **[Claude]** (opcional) Renderizar de novo o vídeo de teste da etapa 2 com a sombra nos títulos; redesenhar a página do design system para celular

### Stories "Um vídeo nasce aqui" (15 s, CFDesigner)

- [x] **[Claude]** Vídeo montado e entregue (`producoes/um-video-nasce-aqui/`, composição `UmVideoNasceAqui`): 7 cenas com cortes na batida (100 BPM), transições de cortina/íris/clarão, `FundoCF` diferente por cena, fotos do dono, C02 dentro do celular, texto atrás dele com recorte refinado. Novos no design system: `EtiquetaRotulo`, `LinhaChamada`, `CantosVisor`, `FundoCF`
- [x] Ajustes da 1ª revisão: efeitos sonoros 12 dB mais baixos; recorte da pessoa refinado (modelo `birefnet-portrait` + limpeza do verde na borda + corpo some antes do cotovelo)
- [x] 2ª revisão aprovada pelo dono: efeitos sonoros −17 dB, contagem em tic-tac na frase "Cinema em 15 segundos", selo flutuante "Making off" em todas as cenas (`SeloFlutuante`, novo no design system)
- [x] 3ª revisão: efeitos sonoros normalizados pelo pico em −40 dBFS (~11 dB abaixo da música, quase imperceptíveis); tic-tac trocado pelo swell de texto do dono (`texto.wav`) com o pico no instante em que o número chega ao 15
- [x] Qualidade máxima por padrão em todos os vídeos (`remotion.config.ts`: PNG, CRF 14, x264 slow); o "Um vídeo nasce aqui" foi rerenderizado assim (`out/um-video-nasce-aqui-final-hq.mp4`), mesmo conteúdo
- [x] Ajuste final: o swell do "15 segundos" agora é cortado (fade de 5 quadros) logo antes de o número parar; arquivo `out/um-video-nasce-aqui-final-hq2.mp4` (imagem idêntica à `-hq`, só o áudio trocado)
- [x] **Vídeo FECHADO pelo dono** (v4, `out/um-video-nasce-aqui-final-v4.mp4`): não mexer mais (ritmo, tempo das cenas, trecho do C02, trecho da música 24–39 s)

### Eletroposto CELESC: vídeo de encerramento (16:9, 3 min, CERTI)

- [x] **[Claude]** Storyboard visual feito (`producoes/eletroposto-celesc/storyboard.html`, gerado por `gerar_storyboard.py`): 46 quadros ilustrados, linha do tempo, locução, texto na tela, som, janela de Libras, depoimentos e captação por diária
- [x] **[Claude]** Storyboard atualizado com 19 quadros reais dos vídeos das etapas 1 e 2 (`referencias/`) e seção de continuidade (números de cada etapa)
- [x] **[Claude]** Quadros trocados por 25 ilustrações do Seedream 5.5 no Magnific (lápis com toque de cor, 625 créditos, autorizado pelo dono), em `ilustracoes/`; quadros reais das etapas ficam como miniatura de referência de plano
- [x] **[Claude]** Versão enxuta para a equipe de captação externa (`captacao.html`, gerada por `gerar_captacao.py`): só planos por diária, orientações de câmera, sequência e entrevistas; sem locução, números nem pontos internos
- [ ] **[dono]** Aprovar o gráfico animado da frota (`grafico-frota/`, composição `EletropostoGraficoFrota`, 18 s, verde da série): Brasil em barras (2015 x 2026) e SC em pontos (cada ponto = 100 veículos). Renderiza isolado pela `entrada.tsx` (Nunito Sans local em `public/fonts/`)
- [x] **[dono]** Decisões de 08/12/2026: rede com 39 estações, 30 municípios e +1.500 km; sem Libras nesta etapa; textos na linguagem verde da série (Nunito Sans, verde `#50f540`); mesmo Nissan Leaf nas 4 diárias; estação ultrarrápida de Joinville já filmada; imagens de arquivo com o dono; fecho na Ponte Anita Garibaldi; nome e cargo no começo de cada depoimento (CERTI e CELESC). Storyboard, captação e gráfico da frota atualizados
- [ ] **[dono]** Confirmar os logos do fecho (ANEEL P&D? Governo de SC?) com os responsáveis na finalização e enviar o logo oficial da CELESC
- [ ] **[dono]** Onde entram os depoimentos na linha do tempo, e nome e cargo de cada entrevistado
- [ ] **[Claude]** Depois da gravação: trocar as ilustrações pelos quadros reais

### CERTI: o que depende do dono

- [ ] **[dono]** (opcional) fotos, manual da marca e, se existirem, os arquivos oficiais do horizontal negativo e do símbolo (hoje derivados por mim)

### Testes que ainda não foram feitos

- [ ] **[dono + Claude]** Legendas com mais vídeos reais: vídeo longo e horizontal (música ao fundo já foi testada no C02) (o primeiro vídeo real, CERTI News, já foi feito: fala real, vertical, arquivo chegou por anexo) O C02 (vertical, fala real, sem música) foi feito e aprovado no CFDesigner; faltam música ao fundo, vídeo longo e horizontal
- [ ] **[Claude]** Confirmar com mais uma referência real o processo de criar design system (skill `marca`, antes `criar-design-system`) (já usado no CERTI com prints, sem vídeo)

### C02 com b-roll

- [x] **[Claude]** Vídeo final entregue (CFDesigner): texto atrás da pessoa, checklist vertical, texto rastreado no parapeito atrás da árvore, zoom final. Novos no design system: `TextoAtras`, `ChecklistVertical`. Novas técnicas: `tecnicas/recorte-pessoa/`, `tecnicas/texto-no-plano/`
- [x] **[Claude]** Texto rastreado virou o efeito `TextoNoPlano` do CFDesigner (guia em `design-systems/cfdesigner/docs/efeitos.md`); o C02 já usa o efeito
- [x] **Música ao fundo testada no C02** (música do Suno + efeitos do dono + look Dourado Suave); receita em `producoes/c02-broll/som/SOM.md`. Segue pendente: vídeo longo e horizontal

### Ferramenta de recorte (texto atrás da pessoa)

- [x] **[Claude]** `scripts/recortar-pessoa.py` + efeito `TextoAtras` do CFDesigner, aprovado pelo dono no C02 (cena 1)
- [x] Script de preparação do ambiente `cf-studio` agora cria o venv do recorte (`/opt/recorte-venv`) e baixa os modelos. Testado aqui; **ainda não provado numa sessão nova**: na próxima sessão, conferir `ls /opt/recorte-venv` e `/opt/recorte-venv/bin/python -c "import cv2, rembg"`

### Conferências rápidas

- [ ] **[dono]** Sempre abrir sessões novas no ambiente **`cf-studio`** (o dono já abriu uma e deu certo; manter o hábito)

### Plano de edição

### Skills da lista do dono

- [ ] **[dono]** Trazer os nomes das próximas skills
- [ ] **[Claude]** Para cada uma: achar, ver se é gratuita, ler antes de instalar, checar conflito com Remotion/design systems
- [x] **[Claude]** `remocn` (github.com/Remocn/remocn, MIT, gratuita) instalada em 21/12/2026 como 4 skills: `remocn`, `remocn-video`, `remocn-add`, `remocn-setup` (sem plugin, sem MCP, sem agentes). Aviso de conflito no topo da skill: não misturar com design systems, caixa alta do repositório vale, 60 fps/1280x720 a adaptar
- [x] Host `remocn.dev` liberado no ambiente `cf-studio` (dono aprovou em 21/12/2026; catálogo responde 200)
- [x] **[Claude]** Remocn preparado no projeto (alias `@/` em `tsconfig.json` e `remotion.config.ts`, `components.json`) e 3 componentes instalados em `src/components/remocn/` (`kinetic-center-build`, `stat-sequence`, `impact-shake`). Exemplo de referência em `tecnicas/remocn-exemplo/` (MP4 e quadros enviados ao dono). Observações: `ui.shadcn.com` está bloqueado, então os componentes são copiados de `remocn.dev/r/<nome>.json`; `kinetic-center-build` precisa de `color` em fundo escuro e da fonte Geist em `--font-geist-sans`
- [x] **[Claude]** `desktop-kit` (github.com/kelano86/desktop-kit, MIT, gratuita) instalada em 21/12/2026 em `.claude/skills/desktop-kit/` (Mac desktop redesenhado em Remotion: Finder, Chrome, Notion, Claude, Claude Code, Blender, Resolve; 16:9 e 9:16). Testada aqui: `npm install`, typecheck e quadros da demo OK. Usa Remotion 4.0.530 em cópia própria do `kit/` (~1 GB), fora do projeto principal; sem `rsync` no ambiente. Aviso de regras do CF Studio no topo da skill. **Ainda não usada em vídeo real**
- [x] **[Claude]** Skills do Tesseract (github.com/mirage-hq/Tesseract) instaladas em 21/12/2026, com autorização do dono, em `.claude/skills/tesseract-{video,motion,3d,audio,design,editor}`. **Licença proprietária da Mirage** (termos em `tesseract-video/references/TERMS-MIRAGE.md`; uso comercial só abaixo de US$ 1 mi/ano). **Programa `tsrct` NÃO instalado** e skills ainda não testadas: precisa de autorização para baixar o CLI (Releases do GitHub; no Linux sem H.264, usar FFmpeg externo)
- [x] **[Claude]** `tsrct` 0.10.0 instalado e testado em 21/12/2026 (render por software com Vulkan lavapipe; MP4 via FFmpeg externo; telemetria desligada). Script de reinstalação: `scripts/instalar-tsrct.sh`. Projeto de teste em `producoes/teste-tesseract/` (`teste.tsrct`, 5 s, 9:16). Falta testar com vídeo real do dono (skill `tesseract-video`) e o fluxo completo com os críticos da skill de motion
- [x] **[Claude]** Teste 3D do Tesseract (`producoes/teste-tesseract-3d/`, `cena.tsrct`): texto 3D dourado "CF", esfera de vidro, chão e luz; vídeo 6 s 720p/24 fps (raster, ~10 min em CPU) e quadro com path tracer (64 amostras, sem denoise, ~8 min). **Lições:** o denoiser do path tracer baixa pesos de `captions-cdn.xyz` (host bloqueado; usar `--no-denoise` ou pedir liberação); raster ~7 s por quadro 1080x1920 em CPU, então render longo exige GPU ou resolução menor
- [ ] **[dono]** ArtCraft (github.com/storytold/artcraft, MIT ou Apache-2.0, avaliado em 21/12/2026): **não instalado**. É um aplicativo de desktop (baixar em getartcraft.com) para montar cenas 2D/3D e gerar imagem, vídeo, música e malhas 3D com modelos de IA pagos de terceiros; não é skill e não roda neste ambiente de nuvem. Se quiser usar, baixar no computador; geração paga só quando o dono pedir, com custo mostrado antes. Se quiser um guia de uso no repositório, pedir
- [x] **[Claude]** Scarlet (github.com/Forward-Future/scarlet, MIT, avaliado em 21/12/2026): editor de vídeo com IA para desktop; o app **não foi instalado** (precisa do computador do dono). As 32 receitas de edição ficaram como **material de consulta** em `materiais/scarlet-skills/` (dependem de ferramentas do app, por isso não são skills ativas). Se o dono quiser, adaptar uma (ex.: `dialogue-pass`, `punch-in`) para skill de verdade

### Skill de auditoria de marca

- [x] **[Claude]** Skill `auditoria-de-marca` criada (entrada do cliente, base de conhecimento, auditoria, produção do que ele pedir)
- [x] **[Claude]** Primeira auditoria (CFDesigner) feita: Doc + página visual, base em `clientes/cfdesigner/` (provisória: só print da grade e Notion)
- [ ] **[dono]** Mandar para completar a auditoria (o relatório está em `clientes/cfdesigner/AUDITORIA.md`, `BASE.md` e `auditoria.html`): print legível da bio e métricas, prints dos melhores e piores posts, 2 min de fala, texto do ChatGPT (o link não abre aqui), objetivo da autoridade
- [ ] **[dono]** Aprovar promessa ("Produção completa de vídeo com IA, do roteiro ao fecho"), nome único e os 4 pilares
- [ ] **[Claude]** Ajustar a skill `marca` (antes `auditoria-de-marca`) com o que o teste mostrou: Instagram e ChatGPT não abrem (pedir prints desde o início)
- [x] Formato do relatório: **os dois**, documento editável + página visual (escolha do dono; já está na skill)

### Arrasta Ilha (grupo de maracatu de Florianópolis): auditoria e design system

- [x] **[Claude]** Pasta do cliente `clientes/arrata-ilha/` com base, voz, auditoria provisória (site e Instagram) e entrada de prints
- [x] **[Claude + dono]** Design system `arrasta-ilha`: cores, tipografia (Zenzero Grotesk Sans, contorno 1,5 px, letras sem juntar) e movimento "batida" aprovados; modelos A a G (aviso, toada, oficina, percussão, destaque, evento, capa) montados com os grafismos oficiais e recortes do site
- [x] **[dono]** Logos recebidas em 27/11/2026 (vertical, com grafismos e horizontal da plataforma, PNG transparente); em uso no fecho (modelo H). Se tiver em vetor, mandar depois
- [ ] **[dono]** Dizer **qual modelo vira stories, carrossel e reels** (o F e o G já existem em stories)
- [ ] **[dono]** (quando puder) fotos em alta, ilustração do instrumentista do cartaz, faixa coral da página Fundamentos, pessoas de roupa branca da página Dança, nome da fonte do texto corrido do site
- [ ] **[dono]** Confirmar: grafia do nome (Arrasta Ilha), promessa, pilares, objetivo (conteúdo para redes e cartazes de oficina), data e planos dos 25 anos (2027)
- [x] **[Claude]** Folha do design system (`ArrastaIlha-Folha`) e versão para a barra lateral: artefato "Arrasta Ilha" (https://claude.ai/artifact/R7VvntKWUCV3WoDDXsteVG), privado. Se o design system mudar, republicar o artefato
- [ ] **[dono]** Aprovar a folha e dizer o que sobra ou falta; depois, carrossel de exemplo (capa, páginas, fecho)
- [x] **[Claude]** Modelo reutilizável de aniversário/homenagem (feed e stories) com campos, guia em `design-systems/arrasta-ilha/docs/modelo-aniversario.md`
- [ ] **[dono]** Foto original da Regente Karen e dos próximos aniversariantes (autorizadas), em alta
- [ ] **[dono]** Mandar mais 2 ou 3 posts que o grupo faz com frequência para virarem modelos
- [ ] **[dono]** Logos dos blocos convidados e os logos de produção, realização, apoio e Libras em arquivos separados (hoje só a fileira em baixa resolução), para o cartaz da Domingueira
- [x] **[Claude]** Apresentação em HTML com as aplicações e pacotes de serviço (https://claude.ai/artifact/RYACE4rjqiYYzv4YVYZmUn; arquivo em `clientes/arrata-ilha/proposta-apresentacao.html`), privada
- [ ] **[dono]** Definir os valores dos pacotes (campos "R$ ___" em branco), conferir se o grupo autoriza mostrar as fotos antes de compartilhar e preencher nome e contato no fim da página
- [ ] **[Claude]** Etapa de legendas do design system (4 opções em imagem), depois terceiro de nome para mestres convidados, números e fecho
- [ ] **[Claude]** Quando houver métricas e fala: fechar a auditoria (Doc + página visual), voz e pilares

- [x] **[Claude]** Ensaio/oficina e aviso de programação refeitos (feed 4:5). Falta foto original do ensaio

### Arrasta Ilha: plano para amadurecer a proposta (combinado com o dono em 27/11/2026)

Ideia: ir com calma, estudar mais o grupo e só apresentar quando houver uma versão bem definida, com exemplos reais do que será entregue. A apresentação "Identidade em ação" (artefato) é o rascunho vivo e vai sendo alimentada.

- [ ] **[dono]** Estudar mais o grupo e trazer informações (rotina, eventos do ano, o que o grupo sente falta, o que já paga de arte, quem decide). Eu atualizo base, auditoria e pacotes a cada informação
- [x] **[dono]** Legenda escolhida: dia a dia A, frase de efeito F (fechada em 27/11/2026)
- [ ] **[dono]** Mandar o trecho de música (para ajustar o corte na batida) e um vídeo do próprio grupo, em melhor resolução, para o teste de transição e legenda
- [ ] **[Claude]** **Etapa de vídeo do design system** (FECHADOS em 28/11/2026: legendas dia a dia e frase de efeito, movimento batida, cortina zigue-zague, texto atrás da pessoa e fecho com a logo; falta testar com fala real e música; números, horas e contagens APROVADOS em 28/11/2026; por demanda, conforme o dono sentir necessidade: terceiro de nome (só se ele pedir no comando) e novas aplicações. Faltavam terceiro de nome para mestre convidado, números, fecho com a logo; movimento "batida" já aprovado)
- [ ] **[Claude]** Vídeo de exemplo para a apresentação (como o grupo seria atendido em vídeo): precisa de storyboard antes e de aprovação; som só do próprio grupo (percussão), nunca sintetizado
- [ ] **[Claude]** Completar a auditoria do grupo (Doc + página visual) quando houver métricas, fala e prints do Instagram
- [ ] **[Claude]** Fechar a lista do que será fornecido (peças por mês, prazos, rodadas) e preencher os valores quando o dono definir; criar versão curta só com os pacotes
- [ ] **[dono]** Pedir ao grupo os arquivos originais (fotos, logos de apoio, vetores) para trocar os recortes de baixa resolução dos exemplos

### Design system tiago-lemos-01 e skill `video-tiago-lemos`

- [x] **[Claude]** Design system criado a partir do vídeo de referência (tela dividida, ouro e preto, Bebas Neue/Poppins/Space Mono), com legenda palavra por palavra, 4 tipos de elemento animado (ícone, título, número, lista; 32 ícones) e 6 sons suaves sintetizados. Skill `video-tiago-lemos` + `scripts/cortar-pausas.py`
- [x] **1º vídeo real feito e aprovado pelo dono (C02, `producoes/c02-tiago/`)**: layout mesclado, ilustrações dos elementos, b-rolls que ilustram a fala (Kling 2.5), fotos no topo, linhas de antes e depois, lista sincronizada com a fala, enquadramento mais alto. Design system `tiago-lemos-01` e skill `video-tiago-lemos` fechados
- [ ] **[dono]** Próximo teste: um vídeo dele **com corte de pausas** (o C02 foi sem corte) e/ou **horizontal**, para provar essas partes da skill
- [ ] **[dono]** (opcional) Mandar fontes, cores e logo oficiais, e sons dele: hoje as cores/fontes são estimadas da referência e os sons são sintetizados

### Episódio 04 "Mesma cena" (CFDesigner)

- [x] Regra nova: **storyboard antes de todo vídeo**. Storyboard, narração (do dono) e música (Suno) feitos; vídeo montado (21,4 s)
- [x] **Episódio 04 aprovado pelo dono em 24/11/2026** (versão só com a narração; ele faz música e efeitos). Calendário e recapitulação em `producoes/serie-conteudos-cfdesigner/CALENDARIO.md`
- [x] **Episódio 04 finalizado pelo dono por conta própria** (música e efeitos feitos por ele): nada mais a fazer

### Vídeo C04 "De onde vêm as boas ideias" (CFDesigner, Reels 9:16)

- [x] **[Claude + dono]** Vídeo **fechado pelo dono em 04/12/2026** (`producoes/c04-ideias/`, composição `C04Ideias`, 25,8 s): bruto inteiro (do primeiro quadro até ele sair de cena), legenda viva, holofote em "BOAS IDEIAS", "SEMPRE OBSERVANDO" e "QUANTO MAIS REPERTÓRIO", B-rolls 04, 01 e 02 em tela cheia, tela dividida com B-rolls 03 e 05 em vídeo, fecho com a logo surgindo enquanto ele sai (losangos em fusão). Só a voz (−14 LUFS), sem efeitos sonoros. Entregue em MP4 4K (`out/c04-ideias-final-4k.mp4`); o ProRes 4K (2,6 GB) passa do limite de envio da conversa
- [x] Novos no banco de efeitos: cartões da `TelaDividida` aceitam vídeo; recorte com BiRefNet (`scripts/recortar-video-birefnet.py`, bem mais limpo que o RVM em corpo inteiro sentado); `remotion.prores.config.ts` para render em ProRes. **Lições:** o fundo do `Holofote` precisa ter os mesmos quadros do recorte; render 4K com `--concurrency=1` (com 2 saíram quadros em branco)
- [ ] **[dono]** Dizer como quer receber o ProRes 4K (2,6 GB): em partes de até 500 MB ou por link (o ambiente só alcança o Drive para baixar, não para subir)

### Episódio 05 (CFDesigner): "Qual sou eu?"

- [x] Pasta da série renomeada: `producoes/serie-conteudos-cfdesigner/` (ep04, ep05, ep06 e `CALENDARIO.md`)
- [x] Roteiro v3.1 feito com a skill `conteudo-viral` (dono em cena, hologramas âmbar nas mãos, IA = imagem 2, transformação em alienígena e robô com glitch, gancho para o ep. 06 "Da argila ao 4K"). Plano em `producoes/serie-conteudos-cfdesigner/ep05-ia-vs-tradicional/PLANO.md`
- [ ] **[dono]** Confirmar a cena do clipe base (A: ele mesmo, de frente, gira de perfil e abre os braços) e aprovar falas e duração (~26 s)
- [x] **[Claude]** Storyboard fechado pelo dono (26/11/2026) e guia de produção feito: `guia-producao.html` e `PROMPT-IA.md` (prompts para o Google Flow, Veo 3 Omni Flash 2.1, pois o Seedance é caro para o dono)
- [ ] **[dono]** Conferir no Omni se aceita vídeo de referência (copiar movimento) ou só imagem
- [ ] **[Claude]** Componentes novos `HologramaMao` e `GlitchTroca` + rastreio das mãos (MediaPipe); quadros de teste para o dono aprovar o estilo
- [ ] **[dono]** Gravar: clipe base de 8 s (você sentado na escada, dando tchau) e a gravação principal falando com as mãos abertas e quase paradas
- [x] **[Claude + dono]** Alienígena do ep. 05 criado e **aprovado pelo dono em 27/11/2026** com a skill de personagem hiper-realista (Grey de pele translúcida, com veias e tendões, corpo inteiro sentado na escada, roupa tecnológica mínima grafite, olhos pretos úmidos). 5 etapas feitas no Magnific, **480 créditos** no total (base de argila 80 no GPT 2.6; foto realista 140 + 130 no Seedream 5.5, a 1ª descartada por canelas vermelhas; folha de personagem 50; cenário da escada 80). Links: [base de argila](https://www.magnific.com/app/creation/p84TH6Gehw), [foto realista aprovada](https://www.magnific.com/app/creation/JNuSdpAOq4), [folha de personagem](https://www.magnific.com/app/creation/1lBbYVpr4r), [cenário](https://www.magnific.com/app/creation/VXOWjGoMMU). As 10 fotos de textura reais estão subidas na conta
- [x] **[Claude + dono]** Robô do ep. 05 criado e **aprovado pelo dono em 27/11/2026** com a mesma skill (humanoide de aço escovado fosco e usado, sem roupa, cabos e pistões no pescoço, olhos laranja-âmbar acesos, mesma pose sentada do alienígena). **Cenário: o mesmo da escada do alienígena** (decisão do dono, sem custo). Gasto: base de argila 80 + foto realista 140 + folha 50 = **270 créditos**. Links: [base de argila](https://www.magnific.com/app/creation/MByT5OrDCm), [foto realista](https://www.magnific.com/app/creation/tC287XfmZJ), [folha de personagem](https://www.magnific.com/app/creation/yiFJt5rPW9). As 9 fotos de textura reais estão subidas na conta. Ressalva: o metal da foto saiu um pouco mais brilhante que o "fosco" pedido (dono aprovou assim)
- [ ] **[dono]** Gerar os clipes de IA (alienígena e robô, mesmo movimento) e a narração; música e efeitos como no 04. **Os dois personagens já têm folha e foto realista prontas**, e o cenário da escada é um só, para usar como referência nos clipes
- [ ] **[dono]** (opcional) Pedir o upscale 4K da folha (~270 créditos), uma 2ª versão do cenário (80) ou o vídeo curto (etapa 6 da skill, só se ele pedir; o preço da finalização pode ser o cheio)
- [ ] **[Claude]** Montar no Remotion depois do storyboard aprovado e entregar o MP4

### Personagem "Ancestral" (dark fantasy, corpo inteiro, skill de personagem hiper-realista)

- [x] **[Claude + dono]** 5 etapas feitas no Magnific, todas aprovadas pelo dono em 27/11/2026, **320 créditos** no total: base de argila 80 (GPT 2.6), foto realista 110 (Seedream 5.5, com 6 texturas reais), folha de personagem 50, cenário 80 (floresta petrificada na neblina, três quartos, 28 mm). 6 fotos de textura reais subidas na conta, sem custo. Links: [base de argila](https://www.magnific.com/app/creation/eINveS2dqL), [foto realista](https://www.magnific.com/app/creation/YMUXlkAWeC), [folha de personagem](https://www.magnific.com/app/creation/4RbzxxK9Aa), [cenário](https://www.magnific.com/app/creation/Cqc1tXzEEy). Ressalvas: osso sem foto (só descrito), couro saiu avermelhado, rostos dos painéis de busto da folha cortados mais fechados que o pedido
- [ ] **[dono]** (opcional) Upscale 4K da folha (~270 créditos), vídeo curto (etapa 6 da skill, só se pedir)

### Episódio 06 (CFDesigner): "Da argila ao 4K" (Grumvald)

- [x] Tema definido pelo dono; rascunho v2 em `producoes/serie-conteudos-cfdesigner/ep06-do-basico-ao-4k/PLANO.md`
- [ ] **[dono]** Reenviar depois as imagens e os trabalhos (texturas, cenário) e gerar o upscale Topaz 4K do render. Parado até o ep. 05 avançar

### Carrosséis do CFDesigner (Instagram 4:5)

- [x] **[Claude]** Carrossel "Claude Code para edição de vídeo" (8 slides, base: artigo do MindStudio de 20/04/2026) **fechado pelo dono**: composição `CarrosselClaudeCode`, PNGs finais 2160×2700 em `out/carrossel/claude-code/final/` (fora do git). É a **base de identidade** dos próximos: receita em `producoes/carrossel-video-ia/README.md`
- [x] **[Claude]** Carrossel "5 geradores de vídeo com IA" (8 slides, base: comparativo de 11 geradores de videoclipes, 2026) **fechado pelo dono**: composição `CarrosselGeradores3`, prints e logos reais dos apps em `producoes/carrossel-video-ia/assets/ferramentas/`, PNGs finais 2160×2700 em `out/carrossel/geradores/final/` (fora do git)
- [x] **[Claude]** Carrossel "Melhor gerador de imagens com IA" (8 slides, modelo **Impacto**, fonte llm-stats.com, nov/2026) **fechado pelo dono**: composição `CarrosselImpacto`, 7 artes geradas no Magnific (945 créditos), PNGs finais 2700×3375 em `out/carrossel/impacto/final/` (fora do git). Modelo registrado em `design-systems/cfdesigner/docs/carrosseis.md`
- [x] Nome do modelo confirmado pelo dono: **Impacto**
- [x] Regra do Magnific definida pelo dono: **só gerar quando ele pedir**, com custo mostrado antes (já no `CLAUDE.md`)
- [x] Carrossel "Vídeo com IA" **descartado pelo dono** (prefere carrosséis com informação real); código removido
- [ ] **[dono]** Mandar os próximos assuntos (texto, link ou artigo colado); eu gero na mesma identidade com as fotos dele. Imagem gerada no Magnific só com autorização (custa ~65 créditos por imagem)

### Título com letra de pincel (CFDesigner)

- [x] **[Claude]** Componente `TituloScript` e fontes de pincel (Kaushan, Yellowtail, Damion) no design system, a partir da referência do dono. **Opção A (Kaushan, âmbar sobre preto) é a preferida**. Exemplo `CFDesigner-TituloScript`; guia em `DESIGN-SYSTEM.md`
- [ ] **[dono + Claude]** Usar a opção A nas capas e nos próximos carrosséis; melhorar com o tempo

### Visual do storyboard (linguagem A)

- [x] **[Claude]** 8 imagens de layout geradas no Magnific (Seedream 5.5, 1k, 200 créditos, autorizado pelo dono em 26/11/2026), em `design-systems/cfdesigner/assets/layout-storyboard/`
- [ ] **[dono]** Aprovar as imagens; depois gerar as caixinhas dos quadros do storyboard e aplicar o layout novo (etapa seguinte, só com custo mostrado antes)

### Quadros desenhados do storyboard (ep. 05)

- [x] **[Claude]** Etapa 1: cena 1 (gancho) em 3 estilos de desenho com a foto do dono como referência (Seedream 5.5, 1k; **105 créditos**, pois a referência soma 10 por imagem). Em `producoes/serie-conteudos-cfdesigner/ep05-ia-vs-tradicional/quadros/opcoes-gancho/`
- [x] **[dono]** Estilo escolhido: **A, lápis com aquarela**, e a folha de personagem como referência
- [x] **[Claude]** Etapa 2: as outras 9 cenas + 2 quadros da transformação (11 imagens, 375 créditos), já aplicadas no storyboard publicado
- [ ] **[dono]** Aprovar os desenhos e dizer o que trocar (posso gerar de novo só as cenas que você não curtir)

### Curta "Grumvald e o Último Botão" (~80 s, vertical, Grok)

- [x] **[Claude + dono]** História, storyboard visual (10 quadros em lápis com aquarela, ~735 créditos do Magnific, autorizados) e continuidade (geografia, sem rabo, um escudo, machado, botão a 40% da altura) **APROVADOS pelo dono em 10/12/2026**. Pasta `producoes/grumvald-ultimo-botao/` (`storyboard.html`, `PROMPTS-GROK.md`, `guia-grok.html`)
- [x] **[Claude]** Referências B e C e as 10 imagens realistas geradas no Magnific (Seedream 5.5, 9:16, 2k; ~880 créditos, autorizados pelo dono em 10/12/2026). Originais em PNG 1440×2560 em `out/grumvald-imagens/` (fora do git)
- [ ] **[dono]** No Grok: animar cada imagem com o prompt de vídeo da mesma cena (`guia-grok.html`, prompts V1 a V10); se a voz mudar entre clipes, gravar a narração à parte
- [ ] **[dono]** Mandar os 10 MP4s para eu montar (cortes, narração, legenda, som baixo, fecho)

### Limpezas pequenas

- [ ] **[dono]** (opcional) Apagar a branch `previews-legenda` no GitHub: não está no `main`, guarda só os rascunhos das opções de legenda do CFDesigner (as escolhas já foram implementadas). Apagar ou manter, tanto faz

### Conteúdo viral (estrutura "momentum")

- [x] **[Claude]** Skill `conteudo-viral` criada a partir da análise do anúncio da Yotto (VDA) e de pesquisa: 3 botões, linha do tempo, ganchos visuais e de fala, série, mapa de momentum
- [x] **[Claude]** Fase 1 acrescentada à skill (28/12/2026) com as aulas 1 e 2 e os PDFs do Protocolo Viral: filtro, conceito, estranheza, DNA visual, primeiro quadro e passo a passo
- [x] **[Claude]** Aula 3 acrescentada (28/12/2026): implícito, tipos de onda, roteiro em batidas ou corrente; e 3 a 5 buscas prontas para o Pinterest
- [x] **[dono]** Mandar 4 a 6 imagens de referência (cor, textura e luz parecidas) para a ficha do DNA visual
- [x] **[Claude]** Skill `conteudo-viral` fechada na parte estratégica (28/12/2026), por decisão do dono; aulas técnicas ficaram de fora
- [ ] **[dono + Claude]** Primeiro teste da skill: **"Cuba não é peça"** (`producoes/cuba-nao-e-peca/PLANO.md`), postar até 30 ou 31/12. **A versão com dominó (v3) foi montada, mas o dono trocou a história: agora é "Três segundos", em lápis com aquarela colorido. As 16 imagens e a simulação inteira com som estão prontas; sons realistas e duas músicas já inseridos (simulação 3); os 16 vídeos do dono chegaram e a versão final v2 (trilha orquestral própria e explosão nova; explosão já no clarão, escolhida pelo dono; logo com fade out) aprovada e legenda em `LEGENDA-TRES-SEGUNDOS.md`; capa em `capa.py`; falta o dono postar. No dia de postar, conferir as notícias.** Conceito aprovado; tudo gerado por IA, nada filmado; DNA visual aprovado e storyboard montado; abertura com o mapa de Cuba aprovada; storyboard aprovado; cena 7 pronta; abertura pronta; sons gerados e prompts de vídeo prontos; todas as imagens finais prontas; falta o dono gerar os 9 vídeos e aprovar os sons (prompts no storyboard)
- [ ] **[dono]** Escolher o primeiro assunto para aplicar a estrutura (preencher o mapa de momentum, storyboard e aprovação antes de montar)
- [ ] **[dono + Claude]** Depois de postar, anotar retenção aos 3 s, tempo médio e envios para calibrar a skill
- [x] **[Claude]** Seção "Território do dono" na skill (10/12/2026): fio condutor = olhar de diretor, três pilares (viral com IA, dia a dia, bastidores) que se alternam, ponto de partida em situação vivida; views dos Reels registradas em `referencia.md`
- [ ] **[dono]** Contar situações do dia (praia, forró, acroyoga...) para virarem ideias de vídeo; o Claude sugere 2 ou 3 por vez. Ep. 05 "Qual sou eu?" continua aguardando a gravação com as mãos abertas

### Prompt Master (materiais/prompt-master)

- [x] **[Claude]** Documento `Prompt_Master.docx` virou página HTML no visual CF Designer (20 prompts em 5 seções, copiar com um clique, busca, tema claro/escuro), em `materiais/prompt-master/`; publicada como artefato privado: https://claude.ai/artifact/5wuDcJ3xTrRDw6qnMHLpvz
- [x] **[dono]** Conferido em 30/11/2026: "f2.8", "traços fiéis" e "fundo branco" corretos, observações removidas dos cards
- [ ] **[dono]** Compartilhar os artefatos com quem for receber (o visual é privado; o de texto está com link aberto) e dizer se quer mais prompts ou outra organização das seções
- [x] **[Claude]** Imagem de teste da versão visual (Seedream 5.5, 1k, **25 créditos**, autorizada pelo dono): mamute congelado na caverna de gelo, em `materiais/prompt-master/imagens/foto-pessoas-reais.png`
- [x] **[Claude + dono]** Estilo aprovado e 21 imagens (uma por prompt, personagens diferentes) geradas em 30/11/2026: 21 × 25 = **525 créditos** + 25 do banco de emoções refeito (o 1º, de raposa, foi bloqueado pelo filtro) = ~550 no total
- [x] **[Claude]** `prompt-master-visual.html` montado (imagem em destaque, prompt abre ao clicar, copiar), versão de texto mantida. Publicada como segundo artefato

### Banco de efeitos `/efeitos` (CFDesigner)

- [x] **[Claude + dono]** Banco **fechado pelo dono em 05/12/2026** com 20 efeitos. `palavra-chave` fica de fora (não precisa); sem outras pendências
- [x] **[Claude]** Catálogo visual com uma animação de cada efeito: https://claude.ai/artifact/VcrKPhJaqx3tXv2UziNjb7 (privado; gerador em `materiais/banco-efeitos/gerar.py`)

### Motion graphics (parte 2, CFDesigner)

- [x] **[Claude]** Skill `motion-graphics` criada, com a proposta dos 10 primeiros
- [x] **[dono]** Lista dos 10 aprovada; só 9:16
- [x] **[Claude + dono]** `capitulo` aprovado em 05/12/2026
- [x] **[Claude + dono]** `frase` aprovada em 05/12/2026
- [x] **[Claude + dono]** `numero` aprovado em 05/12/2026
- [x] **[Claude + dono]** `assinatura` aprovada em 05/12/2026
- [ ] **[dono]** Se tiver, mandar o logo branco em alta ou em SVG (o atual tem 268 × 325)
- [x] **[Claude + dono]** `grafico` aprovado em 05/12/2026
- [x] **[Claude + dono]** `passos` aprovado em 05/12/2026
- [x] **[Claude + dono]** `ranking` aprovado em 05/12/2026
- [x] **[Claude + dono]** `comparacao` aprovada em 05/12/2026
- [x] **[Claude + dono]** `prompt` aprovado em 05/12/2026
- [x] **[Claude + dono]** `colagem` aprovada em 05/12/2026: banco dos 10 completo
- [x] **[Claude]** Catálogo visual dos 10 (preto e creme): https://claude.ai/artifact/UQt226CR3aUn6AujtLkcs5 (privado; gerador em `materiais/banco-motion/gerar.py`)

## Regras que valem para tudo

Estão no `CLAUDE.md`: sem ponto final nas legendas, sem barras de REC, visual limpo e premium, aprovar escolhas de estilo antes de renderizar, nunca versionar vídeos.

## Lógica Torta (Shorts 3D)

- [ ] **[dono]** Aprovar o teste de 12 s em cores vivas, com legendas e transições do CFDesigner (`producoes/logica-torta-teste/`)

## Cor "outono petróleo" (29/12/2026)

- [x] **[Claude]** LUT tirado do vídeo de acampamento do dono (`scripts/lut-outono-petroleo.py`), aplicado em prévia 1080p em IMG_9143 (praia, `--expo -1.05`) e IMG_9026 (cachoeira, `--expo -0.55`)
- [x] **[dono]** 1ª versão recusada (faltava o azul-esverdeado); refeita com banho frio em tudo, versões `petroleo` e `azul`, e os dois vídeos juntos (cachoeira + praia, 21 s)
- [x] **[dono]** Aprovou a cor `petroleo` com o chão alaranjado (praia `--expo -0.95 --chao 1.05 --planta 1`, cachoeira `--expo -0.5 --chao 1.0 --planta 1`); ele pediu chão e pedras mais alaranjados e verde de planta de verdade
- [x] **[Claude]** Vídeo junto renderizado em 4K e entregue (2160×3840, 60 fps, 21 s)
