# Repositório master das produções audiovisuais

Repositório do dono para produzir vídeos e peças com Remotion. Falar em português do Brasil.

## Pendências

Leia `PENDENCIAS.md` no começo da sessão e **lembre o dono das pendências abertas**: ele pediu, porque pode esquecer.

## Estrutura

- `design-systems/<nome>/`: cada design system é independente e traz o seu movimento, transições, legendas, terceiros, números e fecho. Índice e contrato em `design-systems/README.md`. Modelo em `design-systems/_modelo/`.
- `tecnicas/`: só o que não tem marca (lógica de texto das legendas; recorte da pessoa em `tecnicas/recorte-pessoa/`; exemplo de transições com os pacotes oficiais em `tecnicas/transicoes/`).
- `scripts/`: ferramentas gerais (transcrição com Whisper, sugestão de frases de efeito, **análise de vídeo bruto** `analisar-video.py`, **corte de pausas e respiros** `cortar-pausas.py`, **ilustração preto→transparente** `preto-para-alpha.py`, **recorte da pessoa** `recortar-pessoa.py` para texto atrás dela, **rastreio de plano** `rastrear-plano.py` e `mascara-arvore.py` para texto preso à cena).
- `producoes/<nome>/`: os vídeos de verdade, cada um usando UM design system. Registrados em `producoes/index.tsx`.
- `materiais/`: materiais de consulta e para enviar a terceiros (ex.: `prompt-master/`, biblioteca de prompts de IA em HTML; editar `prompts.py` e rodar `gerar.py`).
- `src/Root.tsx`: registra as composições (exemplos de cada design system + produções).
- `.claude/skills/`: `plano-de-edicao` (**com vídeo bruto, antes de editar**), `producao-de-video` (fluxo geral), `design-systems` (índice), `marca` (**chamar com `/marca`**; analisa o material do cliente, monta a base de conhecimento, cria o design system a partir do material e das referências e produz o pedido), `legendas`, `whisper`, **`conteudo-viral`** (da ideia ao storyboard: filtro do assunto, conceito "E se...?", estranheza com significado, DNA visual, primeiro quadro e estrutura "momentum"), `efeitos` (banco de efeitos aprovados, `/efeitos`), **`higgsfield-ugc-marketing`** (**chamar quando o dono pedir anúncio UGC, vídeo de produto para TikTok Shop/Meta ou "Higgsfield"**: da foto do produto ao roteiro e ao prompt do vídeo, com análise de público, painel de agentes e plano de dinheiro; precisa do conector Higgsfield só para gerar; sem ele, vai até o roteiro e o prompt), **`video-tiago-lemos`** (vídeo de fala no estilo `tiago-lemos-01`: corta pausas, legenda palavra por palavra, elementos animados e sons leves), e as skills do Remotion.

## Regras do dono (valem para TODOS os design systems)

- **Legenda nunca termina com ponto final nem com reticências.** Vírgula, `?` e `!` podem.
- **Entrelinha curta, sempre** (pedido do dono, regra geral): nada de espaço grande entre linhas de título, legenda ou texto de peça. Títulos em caixa alta ~0,88 do tamanho da letra, pincel ~0,8, texto corrido ~1,22; entre blocos (título e subtítulo) o vão visível fica em torno de 4% a 8% do tamanho da letra. Se ficar largo, aperte antes de perguntar. (Espaçamento entre LETRAS é outra coisa: normal, não juntar.)
- **Complemento sempre em outra linha** (dono): em rótulos de número, hora e local, a parte extra vai numa linha própria ("anos de maracatu / em Florianópolis", "Espaço Aruanda / na UFSC"), e o texto grande fica colado no de baixo.
- **Sem barras de REC, timecode ou fps** nos vídeos, a menos que ele peça.
- **Limpo e premium.** O elemento principal manda; texto de apoio é pequeno, suave e discreto. Nunca "textão" nem texto chamativo sobrando. Na dúvida: menos texto, menor, mais suave.
- **Vídeo bruto: primeiro o plano de edição** (skill `plano-de-edicao`), mostrar ao dono e esperar aprovação, depois editar.
- **Storyboard sempre, antes de montar qualquer vídeo** (pedido do dono): página visual com quadros reais do material, linha do tempo, o que entra por cima e o som de cada trecho. Mostrar e esperar aprovação antes de montar o vídeo.
- **Efeitos sonoros sempre bem baixos** (pico dos efeitos pelo menos ~12 dB abaixo do pico da voz) e **sem cliques/ticks** (o dono achou feio e distrai). Preferir sons suaves (`suave`, `fraco`, `timeline_in`); se faltar som bom, pedir ao dono que mande efeitos. Dar ênfase só em pausas dramáticas (+4 dB).
- **Light leak oficial (`@remotion/effects`) não usar:** instável sem GPU (testado).
- **Motion blur: só `HtmlInCanvasMotionBlur`** (testado, estável). Não usar `Trail` (sem efeito) nem `CameraMotionBlur` (tinge o fundo).
- **Frases de efeito e escolhas de estilo novas: mostrar e esperar a aprovação** antes de renderizar o vídeo final.
- **Caixinhas e gráficos nunca ficam na frente do rosto de ninguém** (checklist, ícone com rótulo, palavra grande, etc.). Antes de posicionar, olhar onde está o rosto no quadro e mover o gráfico (`topo`/`esquerda`) para uma área livre; se não houver área livre, encurtar ou adiar o gráfico.
- **Caixinhas inclinadas (ex.: ícone com rótulo, 25° em X e Y) sempre viradas para o centro da imagem:** à esquerda afasta o lado direito, à direita afasta o lado esquerdo (o `IconeRotulo` já faz isso sozinho pela posição).
- **Magnific (ou qualquer ferramenta de IA paga): só quando o dono pedir, explicitamente, naquela peça** (autorizado por ele em 24/11/2026). Nunca por iniciativa própria. Antes de gerar: mostrar o conceito e o custo (`simulate_cost`; ~135 créditos por imagem no `gpt-2-6`) e esperar o "pode". Gerar o mínimo (uma imagem para aprovar o estilo, depois as outras). Se ele recusar, não insistir. Sem pedido, escrever o **prompt** (formato, duração, enquadramento, o que evitar e onde entra na edição) e entregar ao dono, que gera onde preferir.
- **Cenários e planos de ambiente gerados por IA: sempre em três quartos** (câmera na diagonal, não de frente), **com visão ampla do ambiente** (pedido do dono em 27/11/2026, lente ~28mm).
- **Terceiro de nome (lower third): NÃO colocar, a menos que o dono peça no comando.** É raro nos vídeos dele. Se pedir, perguntar nome e cargo; nunca inventar.
- **Salvar no `main`** (autorizado pelo dono, sem perguntar). Sessões novas podem começar numa branch própria (ex.: `claude/...`): ao concluir o trabalho, mesclar no `main` e dar push, senão ele fica fora do `main` e pode se perder. Ao mesclar, buscar antes o histórico (`git fetch --depth=10 origin main`).
- **Carrossel e imagens estáticas: sempre a melhor qualidade, em PNG** (`--scale=2.5 --image-format=png`, 2700×3375 para o 4:5 (escala 3 ou maior dá timeout neste ambiente); nunca JPG nem escala menor). Fotos recortadas pelo `scripts/recortar-foto.py`.
- **Storyboard e guia de produção visuais:** use a receita em `design-systems/cfdesigner/docs/storyboard-visual.md` (linguagem A, tema preto, vidro esfumaçado, quadros desenhados com a folha de personagem do dono). Modelo pronto em `producoes/serie-conteudos-cfdesigner/ep05-ia-vs-tradicional/`.
- **Ao instalar uma skill, sempre gerar e mandar ao dono um VÍDEO curto de referência do que ela produz** (pedido do dono em 21/12/2026; antes bastava imagem): render curto (~8 a 15 s, MP4 leve) feito por mim, com quadros-resumo junto, e o resumo da instalação. Se a skill não gera vídeo, mandar imagem.
- **Tudo que eu instalar ou criar vai para o repositório `cf-studio` (e para o `main`)**, para o dono usar depois só pedindo (pedido dele em 21/12/2026): skills em `.claude/skills/`, scripts em `scripts/`, projetos de teste em `producoes/`. Binários grandes (ex.: `tsrct`, 165 MB) não entram no Git: guardar um script de instalação em `scripts/` (ex.: `scripts/instalar-tsrct.sh`) e dizer como rodar.
- **Tesseract (`tsrct`):** numa sessão nova, rodar `bash scripts/instalar-tsrct.sh` antes de usar as skills `tesseract-*`; telemetria sempre desligada.
- **Nunca versionar vídeos** (`out/`, `public/entrada/` são ignorados). Entregar o MP4 na conversa.
- **Nunca misturar elementos de design systems diferentes** numa peça, a menos que ele peça.

## Comandos

- Instalar: `npm ci`. Verificar: `npm run lint`.
- Quadro: `npx remotion still <id> <arquivo.png> --frame=N --browser-executable=/opt/pw-browsers/chromium`
- Vídeo: `npx remotion render <id> out/<nome>.mp4 --browser-executable=/opt/pw-browsers/chromium` (a qualidade máxima já está no `remotion.config.ts`: quadros em PNG, CRF 14, preset slow; áudio final com `loudnorm` a −14 LUFS e AAC 256k)
- Transcrever: veja a skill `whisper` (`/opt/whisper-venv/bin/python scripts/transcrever.py ...`).
