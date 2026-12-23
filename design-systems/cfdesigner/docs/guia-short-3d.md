# Guia Mestre: Shorts 3D + Personagens Palito 2D (cores vivas, acabamento CFDesigner)

> Shorts verticais (9:16, 30 fps) com cenário 3D estilizado em **cores vivas** e personagem palito 2D. Do design system **CFDesigner** vêm as legendas, as transições, o som e o acabamento.

**Como ler**
- A direção (roteiro, planos, câmera, rig do personagem) vem do guia original. Legendas, transições, som, fecho e ferramenta vêm do CFDesigner e das regras do repositório `cf-studio`.
- **Quando houver conflito, a ordem é:** 1) seção 10 (regras consolidadas), 2) a seção 11 (o que foi testado), 3) `design-systems/cfdesigner/DESIGN-SYSTEM.md`, 4) o resto deste guia.
- A seção 2 é estudo dos vídeos de referência: serve para câmera, ritmo e encenação. **As cores e transições citadas lá são as das referências, não as nossas.**

---

## 1. DNA do Estilo e Ficha Técnica Medida

### 1.1 O que define esse estilo visual e narrativo
Híbrido `cg_3d` + `anim_2d` + legendas:
- **Cenário 3D estilizado (toon / low-poly):** geometria limpa, 3 a 4 faixas de luz, contornos quase pretos, **cores vivas e saturadas**, cena bem iluminada.
- **Personagem palito 2D dentro do espaço 3D:** cabeça oval branco-gelo, camisa azul royal, braços e pernas finos, expressões em troca instantânea, com profundidade, oclusão e sombra projetada.
- **Câmera de cinema:** trilho e grua dentro do cenário, paralaxe em 3 camadas.
- **Edição seca:** corte seco como padrão, fade curto e os efeitos aprovados do CFDesigner nas mudanças de etapa.

### 1.2 Especificações Medidas nas Referências

> Medições das referências. O alvo de duração e de corte é o da seção 10.

| Parâmetro | Vídeo 1 (`Ancient Jar`) | Vídeo 2 (`Job in Japan`) | Vídeo 3 (`Railroads`) | Padrão Alvo em Código |
|---|---|---|---|---|
| **Duração** | `64,83s` | `60,57s` | `65,22s` | `60,0s – 65,0s` |
| **Proporção / Resolução** | `9:16` (`360×640` proxy) | `9:16` (`360×640` proxy) | `9:16` (`360×640` proxy) | `1080×1920` (preview `540×960`) |
| **Taxa de Quadros** | `30 fps` cravados | `30 fps` cravados | `30 fps` cravados | `30 fps` (personagens 2D podem animar em `15 fps` / "em dois") |
| **Nº de Planos (aprox.)** | ~21 planos | ~20 planos | ~22 planos | `18 – 24 planos` |
| **Duração Média do Plano** | `~3,1s` | `~3,0s` | `~2,9s` | `2,5s – 4,5s` (exposição) → `1,2s – 2,2s` (clímax) |
| **Cortes Duros (`scene > 0.28`)** | Apenas `1` (quase tudo dissolve/movimento) | `0` (dissolves + zoom-through + impacto) | Apenas `1` (`44,03s`) | `80%` cross-dissolve curto (`0,25–0,35s`), `15%` corte duro de impacto, `5%` match/portal cut |
| **Loudness Integrado** | `-14,0 LUFS` (`LRA 2,1 LU`) | `-14,1 LUFS` (`LRA 1,8 LU`) | `-14,0 LUFS` (`LRA 3,2 LU`) | `-14,0 LUFS`, compressão firme (`LRA 2,0–3,0 LU`) |
| **Ritmo de Fala** | ~150 palavras/min | ~158 palavras/min | ~155 palavras/min | `145 – 165 ppm` (~150–170 palavras por Short) |

---

## 2. Estudo Quadro a Quadro dos 3 Vídeos de Referência

Abaixo está a decupagem estrutural seguindo a metodologia de **6 camadas** da skill `shot-director` (*Sujeito/Ação · Enquadramento · Ângulo/Altura · Lente/Foco · Movimento · Luz/Transição*).

### 2.1 Vídeo 1 — *The Ancient Jar That Warned an Empire* (`64,8s`)
**Tema:** Paradoxo histórico + engenharia antiga (o sismoscópio de Zhang Heng na China Han).  
**Arco emocional:** Curiosidade → Zombaria → Humilhação → Presságio → Revelação Científica → Reverência.

| # | Tempo | Batida Narrativa | Enquadramento · Ângulo · Lente | Ação / Gag Visual | Movimento de Câmera | Transição | Luz e Cor |
|---|---|---|---|---|---|---|---|
| 1 | `00:00–00:02` | **Gancho visual (Frame 0)** | Plano Médio → Close Extremo, eye level, 50mm | Inventor coloca bola de bronze na boca do dragão dourado no vaso gigante | **Push-in rápido** para detalhe da boca do dragão com fogo desfocado atrás | Corte para close (`00:01`) | Interior pedra fria `#6E7582` + braseiro laranja `#FF8C24` |
| 2 | `00:02–00:05` | **Aposta / Aviso** | Plano Médio (por cima do vaso em *foreground*) → Médio no inventor | Imperador e guardas no trono olham céticos; inventor arregala olhos: *"if this ever falls out, run."* | Estático → ligeiro push-in de tensão | Corte seco no *"run"* (`00:05`) | Contraste carmesim do trono `#9E1F24` + luz quente de candelabro |
| 3 | `00:05–00:07` | **Reação cômica** | Plano Conjunto frontal simétrico | Toda a corte cai na gargalhada com lágrimas e corpos balançando | Micro zoom-in cômico / shake leve | **Cross-dissolve** (`00:07`, ~0,3s) | Luz quente de salão + faixas de sol diagonais |
| 4 | `00:07–00:13` | **Explicação do objeto** | Plano Médio-Aberto → **Orbit + Tilt Down** | Mostra os 8 dragões e os 8 sapos de boca aberta em torno do jarro | **Orbit suave (~45°) + Push-in + Tilt down** fechando na boca do sapo | **Cross-dissolve** (`00:13`) | Luz direcional lateral ressaltando o bronze e o dourado |
| 5 | `00:13–00:17` | **Escala e poder** | **Extreme Wide** simétrico de sacada | Imperador pequeno em *foreground* diante de **milhares de soldados** (perfeito para `InstancedMesh`) | **Slow Pull-out / Push-in controlado** mostrando a régua de escala do exército | **Cross-dissolve** (`00:17`) | Exterior ensolarado claro: céu azul `#59A9FF`, castelo creme, tapete vermelho |
| 6 | `00:17–00:22` | **O evento sem efeito** | Plano Médio → **Insert extremo** no cálice | Bola cai na boca do sapo (*clank!*); inventor em pânico; **reflexo do rosto do imperador no vinho imóvel** | Push-in no vaso → corte para insert do cálice com *shallow DOF* → push no rosto entediado | **Cross-dissolve** (`00:20`) | Quente interior + reflexo especular estilizado no líquido |
| 7 | `00:22–00:26` | **Zombaria dobrada** | Plano Aberto lateral (banquete) → Médio no trono | Cortesão cai da cadeira de rir; imperador enxuga lágrimas e franze o rosto: *"most expensive toy"* | Estático com ação forte → push-in lento no imperador | Corte seco de impacto (`00:27`) | Luz de vela quente sobre mesa + sombras azul-arroxeadas |
| 8 | `00:26–00:29` | **Banimento (Gag física)** | Plano Conjunto simétrico no portão da cidade | Inventor voa chutado pelo arco do portão; guardas empurram a carroça com o jarro enquanto aldeões riem | Estático observacional (ação atravessa o quadro em profundidade) | **Cross-dissolve** (`00:29–00:30`) | Luz diurna clara em estrada de terra ocre `#D9A760` |
| 9 | `00:29–00:34` | **Pausa poética (Held Moment)** | Plano Aberto lateral em silhueta | Inventor puxa sozinho a carroça ladeira acima contra um **pôr-do-sol gigante** | **Truck lateral lentíssimo** acompanhando a subida; depois corte para close dele esperando | **Cross-dissolve** (`00:34`) | **Golden Hour icônico:** disco solar gigante `#FFE699` + céu pêssego `#F48C72` + silhueta roxa `#3B223D` + god rays |
| 10 | `00:34–00:46` | **Virada & Mensageiro** | Plano Médio → Aberto de estrada/cidade → Close no mensageiro | Dias se passam; cavaleiro/mensageiro corre ofegante anunciando terremoto a 400 milhas na direção exata do dragão | Tracking acelerado + cortes mais curtos (`~2s`) | **Cross-dissolve** + corte de impacto (`00:46`) | Transição para atmosfera mais dramática/poeira dourada |
| 11 | `00:46–00:58` | **Revelação do mecanismo** | **Cutaway / Raio-X 3D** do jarro + mapa de ondas sísmicas | Mostra o pêndulo interno balançando com ondas invisíveis que derrubam a bola exata da direção do tremor | Push-in + rotação didática no mecanismo interno | **Cross-dissolve** | Contraste escuro interno com brilho dourado/laranja nos componentes móveis |
| 12 | `00:58–01:05` | **Clímax & Epílogo** | Plano Aberto dramático → Fechamento solene | Imperador boquiaberto / reconhecimento do primeiro sismoscópio da história | **Slow Pull-out** solene fechando a composição | Fade/hold final no beat | Iluminação épica com feixes de luz e destaque dourado |

### 2.2 Vídeo 2 — *The Job Nobody Wants in Japan* (`60,6s`)
**Tema:** Sátira corporativa moderna (*oidashibeya* — sala do tédio no Japão).  
**Arco emocional:** Choque cômico → Estranhamento → "Paraíso" → Isolamento → Mistério → Arrepio psicológico.

| # | Tempo | Batida Narrativa | Enquadramento · Ângulo · Lente | Ação / Gag Visual | Movimento de Câmera | Transição | Luz e Cor |
|---|---|---|---|---|---|---|---|
| 1 | `00:00–00:02` | **Gancho visual (Frame 0)** | Close-up em mesa + fundo desfocado (*BokehPass*) | Mão aperta botão gigante **"FIRE EMPLOYEE"** com listras amarelas/pretas → funcionário é **ejetado pelo teto** na cadeira com linhas de ação 2D | Estático no botão → corte seco em ângulo contra-plongée seguindo o voo | Corte seco (`00:01`) + **Cross-dissolve** (`00:02`) | Escritório quente amadeirado + teto azul iluminado |
| 2 | `00:03–00:05` | **Apresentação do antagonista** | Plano Médio → Push-in | Chefe de terno preto, gravata vermelha e **sorriso quadriculado falso** balança chaveiro vermelho **"STORAGE"** | **Slow Push-in** aproximando do sorriso sinistro | **Cross-dissolve** (`00:05`) | Madeira marrom `#8B4E24`, quadro japonês `誠`, luz quente lateral |
| 3 | `00:05–00:07` | **Jornada no espaço** | Plano Médio-Aberto lateral | Chefe conduz funcionário pelo escritório azul até porta com papel colado **"CAREER DEVELOPMENT ROOM"** sobre "STORAGE" | **Truck lateral** acompanhando a caminhada em 3 camadas (cadeiras em *foreground*) | Contínuo até porta abrir (`00:07`) | Escritório corporativo saturado: carpete azul `#1448F0`, paredes brancas brilhantes |
| 4 | `00:07–00:10` | **Revelação da sala vazia** | Plano Médio sobre a mesa (ângulo plongée suave) | Mesa sem PC com **fitas amarelas marcando onde ficavam monitor/teclado/mouse** + teia de aranha na bandeja "TO DO" | **Slow Tilt/Push** explorando a mesa vazia | **Cross-dissolve** para relógio (`00:09`) | Paredes de blocos **verde-menta `#8EC693`**, luz fria opressiva |
| 5 | `00:10–00:14` | **O colega veterano** | Close no relógio → **Tilt Down + Pull-out/Pan** | Relógio fazendo *tick-tock* → desce para cara de camisa turquesa com pés na mesa mexendo no celular | **Tilt down + Pull-out suave** revelando o protagonista chegando à direita | Corte/dissolve (`00:14`) | **Feixe volumétrico amarelo-dourado `#FFD447`** cortando a sala verde na diagonal! |
| 6 | `00:14–00:18` | **Gag da caixa vazia** | Plano Médio na porta → sobre-o-ombro | Chefe abre caixa de presente vermelha com laço amarelo: **sai apenas uma mariposa**; chefe aponta a sala | Estático na gag → recuo revelando calendário `APR MON 7` | **Cross-dissolve** (`00:17`) | Contraste sala verde vs. corredor azul brilhante atrás da porta |
| 7 | `00:18–00:21` | **O "Paraíso"** | Insert do celular (`+$4,500`) → Close feliz → **Overhead (90°)** | Protagonista sorri com salário na tela; corte para **vista de cima dos dois deitados no feixe de sol** de óculos escuros e drinks! | Push-in no sorriso → **Overhead com rotação sutil** | **Cross-dissolve** (`00:21`) | Feixe de sol quente no chão frio (metáfora visual de "férias") |
| 8 | `00:21–00:25` | **Virada social (Ostracismo)** | Plano Médio-Aberto de corredor → **POV do celular** | Colegas no escritório viram a cabeça encarando com olhos arregalados quando ele passa; celular mostra **"Inbox (0)"** com teia de aranha | **Tracking/Truck** no corredor → câmera **mergulha direto na tela do celular** | **Zoom-Through Match Cut** (`00:25`) | Escritório azul frio e clínico (`#D8E6F5` + `#1448F0`) |
| 9 | `00:26–00:29` | **Substituição** | Close no porta-retratos → Pull-out revelando | Outro cara já está na antiga mesa dele com foto de família; protagonista olha em choque (`fake_grin` / boca trêmula) | **Pull-out + Pan leve** revelando a expressão do protagonista à esquerda | Corte seco (`00:29`) | Mesmo escritório azul, mas distância emocional criada pelo enquadramento |
| 10 | `00:29–00:33` | **Passagem de tempo + Pressão** | Close no calendário → Porta abrindo | Folhas de calendário voam (`APR` → `NOV FRI 25`); chefe espia pela fresta da porta com o sorriso falso gigante | Estático no calendário → **Slow Push-in** desconfortável na cara do chefe | **Cross-dissolve** (`00:33`) | Verde-menta + moldura da porta criando sensação de claustrofobia |
| 11 | `00:33–00:39` | **Contraste de escala (O plano-obra-prima)** | Médio no veterano → **Pull-out épico pela janela do prédio** | Veterano com pés na mesa há 3 anos; a câmera **atravessa a janela para fora do arranha-céu noturno**, mostrando dezenas de escritórios azuis estressados e **uma única janela quente amarela** onde ele está feliz! | **Pull-out contínuo (crane/dolly out)** com transição suave pela janela (`00:36–00:39`) | **Cross-dissolve** (`00:36` e `00:39`) | **Contraste cromático máximo:** prédio noturno azul-índigo `#1B3B8C` + pôr-do-sol roxo/rosa ao fundo vs. **1 única janela âmbar `#FFAE33`** |
| 12 | `00:39–00:42` | **Adesão** | Plano Médio frontal | Os dois amigos sentados juntos com pés na mesa tomando drinks com guarda-chuvinha | **Slow Push-in** aconchegante | Corte seco (`00:42`) | Sala verde-menta com luz mais suave |
| 13 | `00:42–00:49` | **O Mistério (Clímax psicológico)** | Médio na porta → **Orbit/Tracking** até a mesa vazia | Protagonista entra na segunda-feira (`APR 28`): o colega sumiu! Cadeira arrumada, **só duas marcas redondas na mesa onde ficavam os pés**. Protagonista espia o corredor vazio | Tracking rápido → **Tilt down + Push-in** nas marcas vazias na mesa | **Cross-dissolve / Pan** (`00:49`) | **Mudança de luz!** O feixe amarelo SUMIU! Sala agora inteiramente fria, verde-azulada, sombria |
| 14 | `00:49–01:01` | **A Explicação & Final Gelado** | Corredor noturno → Close no alarme → Painel elétrico → Porta fechando | Cadeado **"LABOR LAW"** tranca o alarme "FIRE"; chefe desliga disjuntores **"HOPE, A/C, LUNCH, WI-FI, WORK, FRIENDS"** sob uma única arandela quente; protagonista fica sozinho atrás do vidro da porta | **Pan/Truck lento** acompanhando o chefe desligando cada interruptor → **Slow Pull-out** na porta fechada | Hold final no quadro | **Iluminação Deakins (1 fonte prática):** corredor mergulhado em azul-noite `#1E3580` com **1 único cone quente** da arandela de parede `#FFCA7A`! |

### 2.3 Vídeo 3 — *Why Perfect Railroads Don't Work* (`65,2s`)
**Tema:** Paradoxo de engenharia (por que trilhos de trem precisam de frestas — dilatação térmica).  
**Arco emocional:** Surpresa técnica → Comédia da "solução óbvia" → Escalada física (termômetro/calor) → Tensão → Catástrofe espetacular.

| # | Tempo | Batida Narrativa | Enquadramento · Ângulo · Lente | Ação / Gag Visual | Movimento de Câmera | Transição | Luz e Cor |
|---|---|---|---|---|---|---|---|
| 1 | `00:00–00:04` | **Gancho visual (Frame 0)** | Close rasteiro nos trilhos (ground-level) | Trem passa sobre pequena fresta metálica no trilho fazendo *clack-clack* com faísca/vibração | **Low-angle tracking / push-in** focado na junção dos trilhos | Corte / **Cross-dissolve** (`00:03,7`) | Luz solar limpa, céu azul, contraste metálico |
| 2 | `00:04–00:12` | **O "problema"** | Plano Médio no vagão / passageiros + exterior | Passageiros/personagens balançando no trem barulhento; ideia de soldar um trilho "perfeito" sem frestas | **Truck acompanhando o trem** + cortes para reação | **Cross-dissolve** (`00:12`) | Dia vibrante saturado (azul `#4DA6FF`, verde `#5BB344`, vermelho do trem) |
| 3 | `00:12–00:22` | **A tentativa "perfeita"** | Planos Médios cômicos com engenheiro/chefe | Engenheiro orgulhoso solda os trilhos lisinhos; personagem fica **roxo de raiva soltando vapor pelas orelhas** ao testar problemas | Push-in cômico no rosto mudando de cor + fumaça 2D | **Cross-dissolve** (`00:22`) | Luz diurna brilhante com foco nas expressões 2D |
| 4 | `00:23–00:36` | **Falsa perfeição → Chega o verão** | Plano Aberto de ponte/trilho → Céu com sol esquentando | No inverno/primavera o trem desliza perfeito; depois o sol cresce e a temperatura sobe | **Crane / Aerial suave** sobre o trilho esticado na paisagem | **Cross-dissolve** (`00:36`) | Transição gradual de luz fria/diurna para **amarelo/âmbar escaldante** |
| 5 | `00:37–00:44` | **Prova visual com escala real** | **Insert macro** na fresta + calendário/termômetro ao fundo | Paquímetro mede a fresta encolhendo → **uma moeda** entra → **uma folha de papel** mal cabe! Calendário vira `MAY → JULY`, termômetro sobe ao topo | **Slow Push-in** mantendo a fresta centralizada enquanto os objetos mudam | Corte de impacto (`00:44,0`) | **Shader térmico começa nos trilhos:** cinza metálico → roxo `#6A3FB5` → magenta `#FF4FA3` |
| 6 | `00:44–00:57` | **A física invisível (Pressão)** | Plano Médio-Aberto ao longo da linha férrea | Trilhos brilham em **mapa de calor** (`roxo → laranja → amarelo incandescente`), tremendo e emitindo vapor; forças opostas empurrando o aço sem ter para onde ir | **Low-angle push-in / tracking** rápido ao longo da perspectiva de 1 ponto dos trilhos | Corte / shake (`00:57,7`) | **Heatmap emissivo + UnrealBloomPass** + calor de fim de tarde |
| 7 | `00:58–01:05` | **Clímax explosivo** | Plano Aberto da ponte em arcos ao pôr-do-sol → Explosão | Os trilhos **entortam lateralmente em S como uma cobra** (deformação senoidal de spline 3D!), o trem descarrila da ponte e termina em **explosão cartoon em tela cheia** (`01:04`) | **Crane/Tracking dramático + camera shake** no impacto da explosão | Impacto final (`01:04,2`) | **Golden Hour dramático** + explosão laranja/amarela com anel de choque 2D/3D |

---

## 3. Fórmula do Roteiro (Como Escrever Para Esse Estilo)

Todo roteiro neste estilo obedece a **6 regras de ferro**:

### 3.1 Estrutura Cronológica de 6 Atos

> As janelas abaixo valem para 65 s. Num vídeo de 62 a 82 s, esticar na mesma proporção.

| Ato | Janela de Tempo | Palavras (aprox.) | Função Narrativa | Padrão de Abertura / Frase-Tipo |
|---|---|---|---|---|
| **1. Gancho Paradoxal + loop aberto** | `00:00 – 00:05` | 12–18 palavras | Jogar o espectador *no meio de uma ação absurda* e plantar uma pergunta irresistível. | *"É impossível ser demitido no Japão. Mas as empresas inventaram algo muito pior."* |
| **2. Imersão / Cenário** | `00:05 – 00:18` | 30–38 palavras | Construir a geografia e a regra do mundo usando 2ª pessoa (*"Imagine..."*) ou cena concreta (*"Você vê..."*). | *"Imagine seu chefe te levando para uma sala minúscula sem computador e sem trabalho..."* |
| **3. Falsa Calma / Ironia** | `00:18 – 00:30` | 28–35 palavras | Mostrar por que a ideia parece genial, fácil ou ridícula à primeira vista. | *"No começo, parece o paraíso."* / *"A corte inteira riu ainda mais."* |
| **4. Fricção & Passagem do Tempo** | `00:30 – 00:44` | 32–40 palavras | O relógio começa a correr (calendário, estações, rotina); o primeiro sinal de que algo está errado aparece. | *"Aí seus colegas param de olhar... E numa segunda-feira, ele sumiu."* |
| **5. Mecanismo Revelado** | `00:44 – 00:56` | 28–35 palavras | Explicar a causa real (física, histórica ou psicológica) com **uma metáfora visual impossível de esquecer**. | *"Não existe lei contra te deixar miserável. Então eles desligam seu trabalho, seus amigos..."* |
| **6. Clímax & Frase-Martelo** | `00:56 – 01:05` | 12–20 palavras | Payoff visual máximo + frase curta que ecoa e inverte o gancho inicial. | *"...e só esperam. Porque ninguém aguenta fazer nada para sempre."* |

### 3.2 Regras de Escrita Visual (Roteiro → Cena)
1. **Regra do Objeto-Metáfora:** Nunca escreva 3 segundos de narração abstrata sem um objeto físico engraçado ou didático em cena.
   - *Abstração:* "A empresa corta seus benefícios e isola você." → *Objeto:* Quadro de disjuntores com etiquetas `HOPE`, `A/C`, `LUNCH`, `WI-FI`, `WORK`, `FRIENDS` sendo desligados um a um.
   - *Abstração:* "A fresta encolhe até quase desaparecer." → *Objeto:* Paquímetro → moeda → folha de papel entalada no trilho.
   - *Abstração:* "Ele não tem nenhuma tarefa." → *Objeto:* Fita amarela de cena de crime marcando onde ficavam o monitor e o teclado + caixa de presente que solta uma mariposa.
2. **Regra da Escala Progressiva:** Todo vídeo tem pelo menos **1 plano aberto monumental** com régua humana minúscula (ex.: exército de milhares de palitos diante do imperador; fachada inteira do arranha-céu noturno com 1 janela acesa; ponte inteira sobre o vale ao pôr-do-sol).
3. **Regra do Contraste de Ritmo:** Pelo menos **1 momento de respiro visual** de 3–5 segundos antes da virada (ex.: o inventor puxando a carroça no pôr-do-sol; os dois amigos relaxando com drinks). Sem silêncio/calma, o clímax não tem peso.
4. **Regra das Frases Curtas e Faláveis:**
   - Máximo de 14 palavras por frase.
   - Cada frase = 1 batida visual nova (novo movimento de câmera, troca de expressão ou novo objeto).
   - Evitar jargão acadêmico: traduzir tudo para causa e consequência física/emocional.

---

## 4. Direção de Cena e Linguagem de Câmera (`shot-director`)

### 4.1 Os 6 Princípios Inegociáveis de Câmera
1. **Frame 0 é o pôster:** Nunca comece com *fade from black*. O quadro `00:00.00` já entra na ação principal composta e nítida (ex.: botão vermelho "FIRE", boca do dragão com a bola, trilho em close rasteiro).
2. **Um movimento principal por plano:** Cada plano executa **1 movimento limpo e selado** (ponto A → ponto B, velocidade definida, easing suave). Nunca misture orbit + zoom + shake aleatório no mesmo plano.
3. **Push-in real (Dolly), nunca zoom seco:** Para aproximar a emoção, mova `camera.position` fisicamente em direção ao alvo — isso gera paralaxe real entre o *foreground* (mesa, batente, soldado) e o *background*. Reserve mudança de `camera.fov` (zoom) apenas para gags cômicas (*crash zoom*) ou efeito vertigem (*dolly zoom*).
4. **Encenação em 3 camadas de profundidade:** Todo enquadramento 9:16 deve ter:
   - *Foreground:* Um elemento de moldura/escala (canto de mesa, batente de porta, cadeira de escritório, topo do jarro, trilho próximo) — opcionalmente levemente fora de foco.
   - *Midground:* Personagem palito 2D + prop de ação (sempre no centro ou regra dos terços horizontal, cabeça entre `30%` e `55%` da altura do quadro).
   - *Background:* Arquitetura ou paisagem que conta onde estamos e recebe a iluminação atmosférica.
5. **Respeite a Direção de Tela (Regra dos 180°):** Se o personagem anda da esquerda para a direita no corredor, mantenha essa direção em todos os planos da sequência.
6. **Zonas Seguras Verticais (`9:16` — `1080×1920`):**
   - **Topo (`0% – 12%`):** Livre de rostos/elementos críticos (barra de status/UI).
   - **Centro nobre (`15% – 68%`):** Toda a ação principal, rostos, placas e gags visuais.
   - **Faixa de Legenda (`70% – 78%`):** Reservada exclusivamente para a legenda centralizada.
   - **Rodapé (`80% – 100%`) e Margem Direita (`86% – 100%`):** Apenas chão/cenário (cobertos pelos botões de Like/Comentário/Descrição do YouTube Shorts/Reels/TikTok).

### 4.2 Catálogo de Movimentos de Câmera em Three.js

| Movimento | Quando Usar no Roteiro | Parâmetros Típicos em Three.js | Easing Recomendado |
|---|---|---|---|
| **Slow Push-In** *(carro-chefe — ~45% dos planos)* | Tensão crescente, revelação de expressão, foco em piada/detalhe | `camera.position` avança `0,6m – 2,2m` em direção ao `target` durante `2,5s – 4,0s`; `fov` fixo (`42°`) | `easeInOutCubic` ou `easeOutQuad` |
| **Slow Pull-Out / Crane Out** | Isolamento, revelar escala do lugar (arranha-céu, exército, sala vazia) | `camera.position` recua `2,0m – 18,0m` (e opcionalmente sobe em `Y` em arco) | `easeInOutQuart` |
| **Truck Lateral** | Caminhada em corredor, puxar carroça no pôr-do-sol, acompanhar trem | `camera.position.x` e `target.x` deslocam juntos em paralelo à ação (`v_cam ≈ v_sujeito`) | `linear` ou `easeInOutSine` |
| **Tilt Down / Tilt Up** | Relógio → pessoa embaixo; pés → rosto; chão → topo de prédio/estátua | `camera.position` fixo; apenas `target.y` desliza verticalmente | `easeInOutCubic` |
| **Orbit Parcial (`15°–50°`)** | Mostrar objeto 3D por vários lados (jarro dos 8 dragões, mesa, mecanismo) | Coordenadas polares `(r * sin(θ), y, r * cos(θ))` em torno de `target` | `easeInOutSine` |
| **Overhead (`90°`)** | Gag gráfica/geométrica (dois amigos no feixe de sol, mapa de trilhos) | `camera.position.set(x, h, z + 0.01)` olhando para baixo + leve rotação em `Z` (`±5°`) | `linear` |
| **Zoom-Through / Portal Cut** | Entrar em tela de celular, atravessar janela ou reflexo de cálice | Push-in exponencial (`easeInExpo`) nos últimos `0,35s` até o objeto preencher 100% da tela → corte no pico de velocidade | `easeInExpo` → `easeOutCubic` |
| **Trauma Shake (Impacto)** | Botão acionado, terremoto, bola caindo, trilho estalando, explosão | `trauma ∈ [0, 1]` decaindo exponencialmente; offset `±amplitude * trauma² * noise(t)` em `X, Y` e leve roll `Z` (`±2°`) | Decaimento exponencial (`trauma *= exp(-8 * dt)`) |

### 4.3 Lentes (`fov`) por Tipo de Plano (Vertical 9:16)
> **Atenção em 9:16:** O `fov` do `THREE.PerspectiveCamera` é o **campo de visão VERTICAL**! Um `fov = 45°` vertical em `9:16` equivale a um ângulo horizontal bem estreito (`~26°`), o que dá um look cinematográfico super agradável e sem distorção de olho-de-peixe nas bordas!
- **Close-up dramático / Insert de objeto:** `fov = 32° – 38°` (comprime fundo, destaca silhueta).
- **Plano Médio padrão (diálogo/escritório/sala):** `fov = 42° – 48°` (padrão ouro do estilo).
- **Plano Aberto monumental (exército, ponte, arranha-céu):** `fov = 52° – 62°` (aumenta grandiosidade vertical).

### 4.4 Transições (CFDesigner)
| Transição | Quando | Duração |
|---|---|---|
| **Corte seco** (padrão) | entre takes, piadas e impactos | 0 |
| **Fade curto** | mesma ideia, mesmo lugar, respiro | 200–300 ms (6 a 9 frames) |
| `VarreduraAmbar` | mudança de ato: linha âmbar revela a cena nova | conforme o componente |
| `VeuDeLuz` | passagem de tempo (tela esbranquiçada que some) | conforme o componente |
| `FlashCut` | 1 ou 2 impactos fortes no vídeo | 12 frames |
| Zoom-through | entrar em tela, janela ou objeto | 0,35 s e corte no pico |

Nunca usar transição luminosa atrás de texto, nem empilhar efeito âmbar com texto âmbar no mesmo instante. Não usar o light leak oficial de `@remotion/effects` (instável sem GPU).

---

## 5. Direção de Arte, Iluminação e Paleta de Cores

### 5.1 Cor e luz (cores vivas)

A paleta dos cenários **não** segue o CFDesigner (decisão do dono): é viva e muda com o lugar. O âmbar do CFDesigner fica nas legendas e nas transições.

| Cenário | Céu / fundo | Volumes | Destaques | Luz |
|---|---|---|---|---|
| **Rua de dia** | `#5cc8ff` | asfalto `#454b55`, calçada `#d9dee6` | prédios `#e8437a` `#1fb574` `#2f6fe0` `#f08a2c` `#7a52d6`; carros `#e0232f` `#f5c518`; faixa `#ffd21f` | hemisférica `#dff3ff` 1.7 + sol `#fff4dc` 2.2 |
| **Escritório / sala** | `#8fd9ff` | piso `#c9a06a`, mesa `#b86a2c`, parede `#f2f4f8` | telas `#4fc3f0`, abajur `#ffc93c` | hemisférica `#eaf6ff` 1.6 + principal `#fff4dc` 1.6 |
| **Noite** | azul índigo `#14245a` → laranja no horizonte | prédios escuros com janelas amarelas | placas e objetos saturados | 1 fonte quente forte |
| **Subsolo / interior de mecanismo** | vermelho ou âmbar intenso | tijolo saturado | linhas de medida claras | luz vinda de baixo |

- Contraste alto entre personagem e fundo; o objeto-chave tem a cor mais forte do quadro ou um anel amarelo em volta.
- Vinheta leve (até 30% nas bordas), sem escurecer a cena.

### 5.2 Regras Técnicas de Iluminação em Three.js r186
1. **Unidades Físicas Reais (r186):**
   - `DirectionalLight` e `HemisphereLight` usam multiplicador simples (`0.5` a `3.5`).
   - `PointLight` e `SpotLight` usam **candelas** com `decay = 2`! Nunca use `intensity = 1` ou `2` — use `80` a `600` (ou defina `.power` em lúmens) e configure `.distance` proporcional ao cômodo (`8` a `25`).
2. **Sombras Limpas sem Acne (r186):**
   - Use `renderer.shadowMap.enabled = true;` e `renderer.shadowMap.type = THREE.PCFShadowMap;` (**NUNCA** use `PCFSoftShadowMap`, depreciado no r182!).
   - Ajuste o frustum da `DirectionalLight` bem justo ao cenário (`left/right/top/bottom` entre `-12` e `12` em interiores; para paisagens grandes como a ponte/exército, use `SunLight` de `three/addons/lights/SunLight.js` com sombras em cascata automáticas!).
   - `dirLight.shadow.mapSize.set(2048, 2048);`
   - `dirLight.shadow.normalBias = 0.02; dirLight.shadow.bias = -0.0001;`
   - `dirLight.shadow.intensity = 0.65;` — **truque fundamental do estilo:** sombras nunca ficam pretas chapadas, deixando a cor da `HemisphereLight` tingir a sombra com a cor do céu do cenário!
3. **Feixe de Luz Volumétrica Falsa (Fake God Rays):**
   - Crie uma geometria de prisma/cone trapezoidal partindo da janela/sol com `ShaderMaterial` customizado:
     - Atenuação suave ao longo da distância (`smoothstep(1.0, 0.0, vUv.y)`),
     - Atenuação nas bordas pelo ângulo de visão (`pow(abs(dot(vNormal, vViewDir)), 1.5)`),
     - `transparent: true, depthWrite: false, side: THREE.DoubleSide`, cor âmbar (`#d9a441` ou `#e2b45a`), `opacity: 0.22–0.35`.
4. **Tone Mapping e Espaço de Cor (r186):**
   - `renderer.toneMapping = THREE.AgXToneMapping;` (ou `THREE.NeutralToneMapping` — preserva melhor o branco-gelo das cabeças dos personagens e cores saturadas cartoon do que o `ACES` pesado).
   - `renderer.toneMappingExposure = 1.05;`
   - Toda textura de cor (inclusive `CanvasTexture`!) **precisa** de `texture.colorSpace = THREE.SRGBColorSpace;`. Mapas escalares (toon `gradientMap`, `roughnessMap`, `normalMap`) mantêm o padrão linear.

---

## 6. Arquitetura Técnica em Three.js r186: Cenário 3D + Personagens Palito 2D

Esta é a espinha dorsal de engenharia do projeto.

### 6.1 Cenário 3D Estilizado com Contornos Escuros ("Ink Look")

Para alcançar o visual de ilustração 3D dos vídeos sem pesar na GPU nem perder legibilidade:

1. **Sombreamento Toon / Estilizado (`MeshToonMaterial` + Textura Pintada):**
   - Use um `DataTexture` de 3 ou 4 degraus de luminância para cel-shading suave:
   ```javascript
   import * as THREE from "three";

   export function createToonGradient(steps = [95, 165, 225, 255]) {
     const data = new Uint8Array(steps);
     const tex = new THREE.DataTexture(data, steps.length, 1, THREE.RedFormat);
     tex.minFilter = THREE.NearestFilter;
     tex.magFilter = THREE.NearestFilter;
     tex.generateMipmaps = false;
     tex.needsUpdate = true;
     return tex;
   }
   ```
   - **Texturas Procedurais de Canvas 2D (o segredo da riqueza visual!):** Em vez de cores chapadas sem vida, gere texturas 512×512 em Canvas 2D com leve variação tonal e linhas desenhadas à mão:
     - Parede de blocos coloridos com rejuntes escuros levemente irregulares,
     - Madeira com veios desenhados (mesa do chefe, carroça medieval),
     - Pedra de castelo com blocos e ranhuras sutis,
     - Asfalto/terra com grãos estilizados,
     - Placas e etiquetas nítidas em texto vetorial (`"FIRE EMPLOYEE"`, `"CAREER DEVELOPMENT ROOM"`, `"LABOR LAW"`, `"HOPE / WORK / FRIENDS"`).
   - Lembrete r186: sempre `canvasTex.colorSpace = THREE.SRGBColorSpace;` e `anisotropy = renderer.capabilities.getMaxAnisotropy();`.

2. **Sistema Duplo de Contornos Pretos (`#050607`):**
   - **Para objetos curvos / orgânicos / props principais (jarro, dragões, cadeira, trem, botão):** **Inverted Hull Outline** com compensação de distância de câmera no vertex shader (mantém espessura constante em pixels mesmo durante push-in!):
   ```javascript
   export function createOutlineMaterial(thickness = 0.018, color = 0x050607) {
     return new THREE.ShaderMaterial({
       side: THREE.BackSide,
       uniforms: {
         uColor: { value: new THREE.Color(color) },
         uThickness: { value: thickness },
       },
       vertexShader: /* glsl */ `
         uniform float uThickness;
         void main() {
           vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
           float dist = max(-mvPos.z, 0.5);
           // Escalona suavemente com a distância para o traço não sumir de longe nem engordar de perto
           vec3 displaced = position + normal * (uThickness * clamp(dist * 0.16, 0.45, 2.2));
           gl_Position = projectionMatrix * modelViewMatrix * vec4(displaced, 1.0);
         }
       `,
       fragmentShader: /* glsl */ `
         uniform vec3 uColor;
         void main() {
           gl_FragColor = vec4(uColor, 1.0);
           #include <tonemapping_fragment>
           #include <colorspace_fragment>
         }
       `,
     });
   }
   ```
   - **Para quinas retas de arquitetura e mobiliário (mesas, estantes, paredes, batentes, caixas):** `THREE.EdgesGeometry(geometry, 25)` combinado com `LineSegments2` + `LineMaterial` (`three/addons/lines/`), porque no WebGL o `LineBasicMaterial` fica preso em `1px`! Com `LineMaterial({ color: 0x050607, linewidth: 2.5 })`, as arestas ficam grossas e idênticas ao estilo de desenho!

3. **Shader Especial de Mapa Térmico (para explicações físicas como `Railroads`):**
   - Crie um `ShaderMaterial` ou estenda `MeshToonMaterial` via `onBeforeCompile` com uniform `uHeat ∈ [0, 1]` interpolando o gradiente:
     - `0.00`: Cinza aço `#9aa3ad`
     - `0.30`: Petróleo `#0f4c5c`
     - `0.60`: Bronze `#8a6a2a`
     - `0.85`: Âmbar `#d9a441`
     - `1.00`: Âmbar claro `#ffe2a6` (saída > `1.0` linear para o `UnrealBloomPass` pegar só ele)

4. **Multidões e Repetição com `InstancedMesh`:**
   - Exércitos (`Ancient Jar 00:14`), dormentes de trilho (`Railroads`), janelas de arranha-céus (`Japan 00:37`) e árvores devem usar `THREE.InstancedMesh` (1 único *draw call* para 2.000 elementos!).

---

### 6.2 Sistema de Personagens Palito em 2D no Espaço 3D (`StickCharacter2D`)

Este é o diferencial central pedido para o projeto: **os personagens são 2D (palito desenhado), vivendo dentro do cenário 3D**.

#### Por que usar `Canvas2D Vector Rig` em um plano 3D Y-Billboard com `alphaTest` e `customDepthMaterial`?
1. **Traço 2D 100% autêntico:** Curvas vetoriais perfeitas (`bezierCurveTo`, `arc`, `lineCap = "round"`), expressões faciais hiper-expressivas, troca de rosto instantânea, sobrancelhas, gota de suor, vapor de raiva, dentes quadriculados, óculos escuros e acessórios — tudo impossível de igualar com cilindros 3D rígidos.
2. **Integração 3D impecável:** Como o personagem é um `Mesh(PlaneGeometry)` no espaço 3D usando `alphaTest: 0.5` (renderizado no pass opaco!), ele:
   - Entra atrás de mesas, cadeiras, batentes de porta e outros personagens com **Z-buffer exato** (sem bugs de transparência!),
   - **Projeta sombra real da silhueta do palito** no chão e nas paredes 3D (via `mesh.customDepthMaterial`),
   - Recebe luz/sombra atmosférica da cena (usando `MeshLambertMaterial` ou `MeshToonMaterial` com alta resposta ambiente + `emissive` sutil para nunca escurecer demais o rosto!).
3. **Animação "Em Dois" (12–15 fps) dentro do mundo 3D a 30 fps:** Atualizar o desenho 2D do rig a cada 2 frames (`15 fps`) enquanto a câmera 3D desliza lisa a `30 fps` cria exatamente o charme *Spider-Verse / Grease Pencil* dos vídeos de referência!

#### Anatomia e Proporções Exatas do Personagem Palito 2D
Para um canvas de `512 × 1024 px` (proporção `1:2`, correspondendo a um plano de `0,90m × 1,80m` no mundo 3D, com pivô nos pés `y = 0`):

```
          ┌─────────────────────┐  y = 1.80m (topo chapéu/cabelo)
          │    ╭───────────╮    │
          │   │  CABELOS /  │   │  ← Cabeça oval: 40% da altura total!
          │   │   ROSTO 2D  │   │    rx = 155px, ry = 138px
          │    ╰───────────╯    │    Fill: #eef2f5 | Sombra borda: #9aa3ad
          ├─────────────────────┤    Stroke: #050607 (10px no canvas 512)
          │      ╭───────╮      │
          │    ╱ │TRONCO │ ╲    │  ← Tronco cápsula/feijão: 32% da altura
          │   ╱  │ROUPA +│  ╲   │    Largura ~130px, altura ~260px
          │  •   │GRAVATA│   •  │    Braços palito: stroke #050607, 12px
          │      ╰──┬─┬──╯      │    IK 2 segmentos (ombro→cotovelo→mão)
          │         │ │         │  ← Pernas palito: 28% da altura
          │         │ │         │    IK 2 segmentos (quadril→joelho→pé)
          │       ══╝ ╚══       │  ← Pés ovais/retângulos arredondados
          └─────────────────────┘  y = 0.00m (chão + ContactShadow)
```

#### Comportamento de Orientação no Espaço 3D (Y-Billboard + Estados de Direção)
- Nunca use `THREE.Sprite` (que tomba em câmera alta/baixa e destrói planos *overhead*).
- Em vez disso, no `update(camera)`:
  - **Modo padrão (`cylindrical`):** o plano gira apenas no eixo `Y` para encarar a câmera (`Math.atan2(camPos.x - pos.x, camPos.z - pos.z)`), mantendo o personagem perfeitamente vertical em pé.
  - **Modo direcional (`facing`):** compara o vetor de direção em que o personagem está olhando (`character.facingAngle`) com o vetor até a câmera e seleciona automaticamente o desenho 2D correspondente:
    - `front` (encarando a câmera),
    - `three_quarter_left` / `three_quarter_right` (rosto deslocado lateralmente dentro do oval da cabeça!),
    - `profile_left` / `profile_right` (perfil andando no corredor),
    - `back` (nuca coberta pelo cabelo escuro, como em `Japan 00:16` e `00:22`!).
  - **Modo deitado (`floor`):** permite rotacionar o plano em `X = -Math.PI / 2` para planos *overhead* (como os dois amigos deitados no feixe de sol em `Japan 00:20`!).

#### Biblioteca Obrigatória de Expressões Faciais 2D (Troca Discreta por Keyframe)
Todas as expressões trocam em **1 frame** (interpolação `step`), acompanhadas de um micro *squash & stretch* de 4 frames na cabeça (`scaleX: 1.08, scaleY: 0.92 → 1.0, 1.0`) para dar vida!

| ID da Expressão | Olhos | Sobrancelhas | Boca | Extras 2D | Uso Narrativo |
|---|---|---|---|---|---|
| `neutral` | 2 ovais pretos sólidos | Retas curtas | Traço leve curvado | — | Escuta, caminhada, explicação |
| `happy` | Ovais pretos ou arcos `^ ^` | Levantadas | Arco largo aberto/fechado | — | Sucesso, "paraíso", salário |
| `fake_boss` | Arcos felizes `^ ^` | Suaves | **Retângulo arredondado branco com grade de dentes pretos** | — | Sorriso corporativo falso (icônico!) |
| `shocked` | **Círculos brancos grandes com pupila pontinho** | Muito altas em arco | Pequeno "o" ou boca ondulada trêmula | Linhas de choque ao redor da cabeça | Susto, demissão, sumiço, terremoto |
| `angry_steam` | Olhos espremidos ou brancos tensos | Grossas em **V** fechado | Dentes cerrados / grito | **Tint âmbar na cabeça + vapor branco nas laterais** | Raiva cômica, frustração |
| `bored` | Metade superior tampada por pálpebra reta | Caídas / retas | Linha reta curta | Olheiras sutis | Tédio, rotina, ceticismo |
| `smug` | Semicerrados confiantes | Uma erguida, outra baixa | Sorriso torto lateral | — | Arrogância (imperador, engenheiro) |
| `crying_laugh` | Arcos `> <` espremidos | Inclinadas | Boca aberta rindo | **Gotas de lágrima em `#7cbccb` voando** | Zombaria da corte |
| `chill_shades` | **Óculos escuros pretos com reflexo diagonal branco** | Relaxadas | Sorriso sereno | Guarda-chuvinha de drink | "Férias no trabalho" |
| `dead_inside` | Pontinhos minúsculos sem brilho | Retas baixas | Traço reto | Sombra vertical azulada no topo da testa | Desespero silencioso (final de `Japan`) |

#### Código Base da Classe `StickCharacter2D` (Three.js r186)

```javascript
import * as THREE from "three";

export class StickCharacter2D extends THREE.Group {
  constructor(config = {}) {
    super();
    this.config = {
      height: 1.75,
      shirtColor: "#3d8bf2",
      tieColor: "#1e3a78",
      hairStyle: "parted", // "parted" | "slick_gray" | "bun" | "emperor_hat" | "cap"
      hairColor: "#16181c",
      headColor: "#eef2f5",
      outlineColor: "#050607",
      ...config,
    };

    // Estado animável pelo TimelineDirector
    this.state = {
      expression: "neutral",
      facing: "front", // "front" | "3/4_L" | "3/4_R" | "back"
      pose: "idle",    // "idle" | "walk" | "sit" | "point" | "hands_up" | "phone" | "lie_down"
      walkPhase: 0,
      headTint: null,  // ex: "#d9a441" para raiva
      steam: 0,        // 0..1 nuvens de vapor nas orelhas
      squash: 1.0,     // micro squash-and-stretch em trocas de expressão
      billboardMode: "cylindrical", // "cylindrical" | "fixed" | "floor"
    };

    // Canvas 2D offscreen em alta resolução
    this.canvas = document.createElement("canvas");
    this.canvas.width = 512;
    this.canvas.height = 1024;
    this.ctx = this.canvas.getContext("2d");

    this.texture = new THREE.CanvasTexture(this.canvas);
    this.texture.colorSpace = THREE.SRGBColorSpace; // obrigatório no r186!
    this.texture.minFilter = THREE.LinearMipmapLinearFilter;
    this.texture.magFilter = THREE.LinearFilter;

    // Plano 2D com alphaTest para entrar no pass OPACO (ordenação 3D perfeita!)
    const width = this.config.height * 0.5;
    const geom = new THREE.PlaneGeometry(width, this.config.height);
    geom.translate(0, this.config.height / 2, 0); // pivô nos pés (y = 0)

    const mat = new THREE.MeshToonMaterial({
      map: this.texture,
      alphaTest: 0.5,
      side: THREE.DoubleSide,
      emissive: new THREE.Color(0xffffff),
      emissiveMap: this.texture,
      emissiveIntensity: 0.22, // rosto legível sem parecer aceso no escuro
    });

    this.plane = new THREE.Mesh(geom, mat);
    this.plane.castShadow = true;
    this.plane.receiveShadow = false;

    // Sombra projetada respeitando o recorte exato do boneco palito 2D!
    this.plane.customDepthMaterial = new THREE.MeshDepthMaterial({
      depthPacking: THREE.RGBADepthPacking,
      map: this.texture,
      alphaTest: 0.5,
    });
    this.add(this.plane);

    // Sombra de contato radial colada no chão (ancora o 2D no piso 3D)
    this.contactShadow = this._createContactShadow(width * 0.85);
    this.add(this.contactShadow);

    this._lastDrawnFrame = -1;
    this.redraw(0);
  }

  _createContactShadow(size) {
    const c = document.createElement("canvas");
    c.width = c.height = 128;
    const g = c.getContext("2d");
    const grad = g.createRadialGradient(64, 64, 4, 64, 64, 62);
    grad.addColorStop(0, "rgba(18, 16, 28, 0.45)");
    grad.addColorStop(1, "rgba(18, 16, 28, 0.0)");
    g.fillStyle = grad;
    g.fillRect(0, 0, 128, 128);
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    const mesh = new THREE.Mesh(
      new THREE.PlaneGeometry(size, size * 0.55),
      new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false })
    );
    mesh.rotation.x = -Math.PI / 2;
    mesh.position.y = 0.004; // evita z-fighting
    return mesh;
  }

  updateOrientation(camera) {
    if (this.state.billboardMode === "cylindrical") {
      const camPos = new THREE.Vector3();
      const myPos = new THREE.Vector3();
      camera.getWorldPosition(camPos);
      this.getWorldPosition(myPos);
      this.plane.rotation.set(0, Math.atan2(camPos.x - myPos.x, camPos.z - myPos.z), 0);
    } else if (this.state.billboardMode === "floor") {
      this.plane.rotation.set(-Math.PI / 2, 0, 0);
      this.contactShadow.visible = false;
    }
  }

  // Atualiza desenho 2D "em dois" (a cada 2 frames de 30fps = 15fps cartoon)
  redrawIfNeeded(frameIndex) {
    const stepped = Math.floor(frameIndex / 2);
    if (stepped === this._lastDrawnFrame) return;
    this._lastDrawnFrame = stepped;
    this.redraw(stepped / 15);
  }

  redraw(t) {
    const ctx = this.ctx;
    ctx.clearRect(0, 0, 512, 1024);
    ctx.save();
    ctx.lineCap = "round";
    ctx.lineJoin = "round";

    // Respiração sutil + squash & stretch
    const bob = Math.sin(t * 3.0) * 4;
    const sx = this.state.squash;
    const sy = 2.0 - this.state.squash;
    ctx.translate(256, 980);
    ctx.scale(sx, sy);
    ctx.translate(-256, -980);

    // 1. Pernas palito (IK simples 2 segmentos)
    this._drawLegs(ctx, t);
    // 2. Tronco cápsula + roupa + sombra 2-tons + contorno
    this._drawTorso(ctx, bob);
    // 3. Braços palito
    this._drawArms(ctx, t, bob);
    // 4. Cabeça oval + cabelo/chapéu + expressão facial 2D
    this._drawHead(ctx, bob);

    ctx.restore();
    this.texture.needsUpdate = true;
  }

  // Métodos _drawLegs, _drawTorso, _drawArms e _drawHead implementados por módulos vetoriais 2D
  _drawLegs(ctx, t) { /* traços #050607 lineWidth=14 + pés ovais */ }
  _drawTorso(ctx, bob) { /* cápsula arredondada + camisa/terno/gravata/crachá + stroke 10px */ }
  _drawArms(ctx, t, bob) { /* braços articulados conforme state.pose */ }
  _drawHead(ctx, bob) { /* oval + sombra interna + cabelo + expressão da tabela 6.2 */ }
}
```

> **Dica de Ouro para Props na Mão do Personagem:** Objetos pequenos que o personagem segura (celular, xícara, chaveiro `"STORAGE"`, guarda-chuvinha) podem ser desenhados **direto no Canvas 2D do personagem** (zero risco de desalinhar da mão palito!) OU anexados como malha 3D filha apenas quando a câmera fizer *insert* ou *zoom-through* naquele objeto (como o celular `"Inbox (0)"` em `Japan 00:24`).

---

## 7. Pós-Processamento, Legendas, Áudio e Renderização MP4 Determinística

### 7.1 Pipeline de Pós-Processamento (`EffectComposer` — Three.js r186)

Ordem exata dos passes (seguindo `threejs-postprocessing`):

```javascript
import * as THREE from "three";
import { EffectComposer } from "three/addons/postprocessing/EffectComposer.js";
import { RenderPass } from "three/addons/postprocessing/RenderPass.js";
import { UnrealBloomPass } from "three/addons/postprocessing/UnrealBloomPass.js";
import { BokehPass } from "three/addons/postprocessing/BokehPass.js";
import { ShaderPass } from "three/addons/postprocessing/ShaderPass.js";
import { OutputPass } from "three/addons/postprocessing/OutputPass.js";

// Buffer MSAA 4x em HalfFloat (crucial porque EffectComposer ignora antialias do renderer!)
const renderTarget = new THREE.WebGLRenderTarget(width, height, {
  type: THREE.HalfFloatType,
  samples: 4,
});
const composer = new EffectComposer(renderer, renderTarget);
composer.setPixelRatio(1); // em renderização MP4 1080x1920, pixelRatio = 1 exato
composer.setSize(width, height);

composer.addPass(new RenderPass(scene, camera));

// 1. Bloom seletivo suave (só sol, lâmpadas e telas; vinheta leve)
const bloomPass = new UnrealBloomPass(new THREE.Vector2(width, height), 0.32, 0.35, 0.88);
composer.addPass(bloomPass);

// 2. Profundidade de campo (desligada por padrão; ativada só em planos de close/insert!)
const bokehPass = new BokehPass(scene, camera, { focus: 3.0, aperture: 0.0018, maxblur: 0.008 });
bokehPass.enabled = false;
composer.addPass(bokehPass);

// 3. Pass customizado de acabamento: Vinheta sutil + cor viva + fade entre cenas
const finishPass = new ShaderPass(FinishGradeShader);
composer.addPass(finishPass);

// 4. SEMPRE por último: aplica toneMapping + conversão sRGB uma única vez
composer.addPass(new OutputPass());
```

### 7.2 Legendas (CFDesigner, componente `Legendas`)
- **Dia a dia:** Montserrat 700, branco-gelo `#eef2f5`, contorno preto fino, **sem tarja, caixa ou linha**; palavra falada em âmbar `#d9a441`.
- **Agrupamento:** até 34 caracteres, 7 palavras, quebra em pausa de 550 ms, linhas balanceadas, entrelinha 1,12.
- **Posição:** base do bloco em `y ≤ 1440 px` (acima dos 24% de baixo). Os pés do personagem ficam acima das legendas.
- **Nunca** terminar com ponto final nem reticências. Vírgula, `?` e `!` podem.
- **Frase de efeito:** "Título de cinema" (palavra-chave gigante em Bebas âmbar, resto pequeno em branco, fundo levemente escurecido) ou `TextoAtras`. Sempre aprovada pelo dono antes do render.
- **Título de abertura (opcional):** `TituloScript`, linguagem A (Montserrat 800 + uma palavra em Kaushan âmbar), entrelinha curta.

### 7.3 Áudio
- **Voz:** narrador masculino PT-BR `br_005`, conversacional e ágil. Testar antes a pronúncia de siglas e estrangeirismos (a legenda mantém a grafia correta). Uma micro-pausa de 0,35 a 0,5 s antes da virada.
- **Trilha:** instrumental leve, corte suave em ~2,2 kHz, 16 a 20 dB abaixo da voz. Quase silêncio de 0,3 s antes do punchline.
- **Efeitos:** do kit `design-systems/cfdesigner/assets/sfx/`, **bem baixos** (pico ao menos 12 dB abaixo do pico da voz) e **sem cliques nem tique-taque**. Não é preciso som em toda ação.

| Ação | Arquivo |
|---|---|
| abertura | `suave.wav` |
| saída de elemento | `fraco.wav` |
| cartão ou placa entrando (0,1 s antes) | `cartao.wav` |
| ícone ou objeto-chave aparecendo | `icone.wav` |
| zoom forte, impacto, logo | `grande.wav` |
| mudança de ato ou passagem de tempo | `timeline_in.wav` / `timeline_out.wav` |
| frase de efeito | `texto.wav` (pico em ~0,9 s) |

Não usar `tick.wav`, `tick_final.wav` nem `relogio.wav`. Se faltar um som (explosão, porta, disjuntor), pedir ao dono, sem sintetizar um estalo.
- **Master:** `-14 LUFS`, True Peak `≤ -1.5 dBTP`, AAC.

### 7.4 Motor e render (padrão do repositório: Remotion)
1. O vídeo é uma composição Remotion em `producoes/<nome>/`, com o 3D dentro de `<ThreeCanvas>` (`@remotion/three`, já instalado, na mesma versão do `remotion` do projeto).
2. **Todo movimento sai de `useCurrentFrame()`**. Não usar `useFrame`, `THREE.Clock`, `THREE.Timer` nem `Math.random()` (usar `random()` do Remotion).
3. Legendas, gráficos e transições são os componentes React do CFDesigner, por cima do canvas.
4. Motion blur, se precisar, só `HtmlInCanvasMotionBlur`.
5. Render (a qualidade já está no `remotion.config.ts`):
```bash
npx remotion render <id> out/<nome>.mp4 --gl=angle --browser-executable=/opt/pw-browsers/chromium
```
Sem GPU, testar WebGL, contorno e bloom num quadro antes; se `--gl=angle` falhar, usar `--gl=swangle`.

Fora do repositório (outro editor), vale a captura quadro a quadro com Playwright + FFmpeg, mantendo cor, legenda e som desta seção.

### 7.5 Gráficos e fecho
- Texto de apoio e gráficos: os de `cfdesigner/graficos/` e o vidro esfumaçado. **Nunca na frente do rosto.** Sem emoji, sem barras de REC ou timecode.
- **Fecho:** o vídeo termina na frase-martelo e na pergunta para os comentários, pequena e suave. Logo CFDesigner (`FechoSimples`) só se o dono quiser assinar o episódio.

---

## 8. Arquitetura de Projeto Recomendada (Pronta para Replicar)

```text
producoes/<nome>/
  roteiro.md          6 atos, frases e loop aberto
  storyboard.html     quadros, tempo, o que entra por cima e o som (aprovar antes de montar)
  storyboard.ts       fonte única: takes, câmeras, poses, sons e legendas
  Video.tsx           composição Remotion (registrar em producoes/index.tsx)
  cenas/              um arquivo por cenário 3D
  motor/              CameraRig, Luzes, MateriaisToon, Contornos, StickCharacter2D, FX2D
```

### 8.1 Contrato Declarativo do `storyboard.js` (Exemplo Executável)

Cada plano é especificado como dado puro — traduzindo diretamente a tabela do `shot-director`:

```javascript
export const STORYBOARD = [
  {
    id: "shot_01_hook",
    scene: "bossOffice",
    start: 0.0,
    end: 2.2,
    transitionIn: { type: "none" },
    lighting: "sala_com_feixe",
    camera: {
      fov: 38,
      move: "push_in",
      fromPos: [0.0, 1.35, 2.4],
      toPos: [0.0, 1.28, 1.75],
      fromTarget: [0.0, 0.95, 0.0],
      toTarget: [0.0, 0.95, 0.0],
      easing: "easeOutQuad",
      dof: { enabled: true, focus: 1.8, aperture: 0.002 },
    },
    actors: [
      { id: "employee", pos: [0.0, 0.0, -2.2], expression: "bored", pose: "sit", facing: "front" },
    ],
    events: [
      { at: 0.85, action: "pressFireButton", shake: 0.55, sfx: "grande.wav" },
    ],
  },
  {
    id: "shot_02_eject",
    scene: "bossOffice",
    start: 2.2,
    end: 3.6,
    transitionIn: { type: "cut" }, // padrão
    lighting: "sala_com_feixe",
    camera: {
      fov: 46,
      move: "tilt_up",
      fromPos: [0.0, 1.1, 3.2],
      toPos: [0.0, 1.1, 3.2],
      fromTarget: [0.0, 1.2, -1.8],
      toTarget: [0.0, 3.8, -1.8],
      easing: "easeOutExpo",
      shake: 0.4,
    },
    actors: [
      { id: "employee", expression: "shocked", pose: "hands_up", motionLines: true },
    ],
  },
  {
    id: "shot_03_boss_key",
    scene: "bossOffice",
    start: 3.6,
    end: 6.4,
    transitionIn: { type: "fade", duration: 0.25 }, // só quando pedir respiro
    lighting: "sala_com_feixe",
    camera: {
      fov: 42,
      move: "push_in",
      fromPos: [0.2, 1.45, 2.6],
      toPos: [0.1, 1.48, 1.7],
      fromTarget: [0.0, 1.35, -0.5],
      toTarget: [0.0, 1.42, -0.5],
      easing: "easeInOutCubic",
    },
    actors: [
      { id: "boss", pos: [0.0, 0.0, -0.5], expression: "fake_boss", pose: "hold_key", facing: "front" },
    ],
  },
];
```

---

## 9. Checklist Obrigatório de Execução e QA (Para Eu Mesmo Seguir)

Antes de considerar qualquer Short finalizado, passar rigorosamente por todos os itens abaixo:

### 0. Antes de montar
- [ ] **Storyboard visual mostrado e aprovado** pelo dono (receita em `cfdesigner/docs/storyboard-visual.md`).
- [ ] Frases de efeito e escolhas novas de estilo aprovadas.
- [ ] Ferramenta de IA paga só se o dono pedir nesta peça, com o custo mostrado antes.

### A. Roteiro e Ritmo
- [ ] **Frame 0 = Pôster:** O primeiro frame já tem ação, cor forte e objeto icônico visível (nunca preto).
- [ ] **Duração total** entre `62s` e `82s`, com narração em `145–165 ppm`.
- [ ] **6 atos claros** (Gancho paradoxal → Imersão → Falsa calma → Virada/tempo → Mecanismo visual → Clímax + frase-martelo).
- [ ] **Pelo menos 3 metáforas físicas cômicas/didáticas** e **1 momento de pausa/respiro** antes da virada.
- [ ] **Pelo menos 1 plano aberto monumental** com régua humana de escala.

### B. Direção de Câmera e Edição (`shot-director`)
- [ ] **1 movimento principal por plano** (nunca câmera flutuando sem propósito).
- [ ] **Paralaxe real em 3 camadas** (`foreground`, `midground`, `background`) nos planos de `push_in`, `pull_out` e `truck`.
- [ ] **Corte seco como padrão**, fade de 200–300 ms só em respiro, `VarreduraAmbar` / `VeuDeLuz` nas mudanças de ato.
- [ ] **Safe zones 9:16 respeitadas:** Rostos e placas entre `15%–68%` da altura; base das legendas em até `75%` (`y ≤ 1440 px`).
- [ ] **Regra dos 180° preservada** em todas as sequências de deslocamento.

### C. Visual, Iluminação e Híbrido 3D + 2D
- [ ] **Cores vivas** nos cenários (seção 5.1); âmbar do CFDesigner só em legendas e transições.
- [ ] **Fonte prática visível** ou motivada em cada cenário (janela com god ray, arandela, tocha, disco solar).
- [ ] **Contornos pretos `#050607` consistentes** no cenário 3D (casca invertida, seção 11.3) e nos personagens 2D.
- [ ] **Personagens 2D perfeitamente ancorados no 3D:** `alphaTest: 0.5` (sem artefatos de transparência atrás de móveis), `customDepthMaterial` (sombra projetada fiel) e `ContactShadow` sob os pés.
- [ ] **Trocas de expressão em passo discreto** (`step`) com micro *squash & stretch* de 4 frames + animação corporal 2D "em dois" (`15 fps`).

- [ ] Nenhuma legenda termina com ponto ou reticências; entrelinha curta.
- [ ] Efeitos sonoros ≥ 12 dB abaixo da voz, sem cliques.

### D. Higiene Técnica Three.js r186 (`threejs-skills`)
- [ ] Movimento só por `useCurrentFrame()` (sem `useFrame`, `Clock`, `Timer` ou `Math.random()`).
- [ ] Usar `THREE.PCFShadowMap` — **nunca `PCFSoftShadowMap`** (depreciado no r182).
- [ ] Usar `HDRLoader` de `three/addons/loaders/HDRLoader.js` — **nunca `RGBELoader`**.
- [ ] Definir `texture.colorSpace = THREE.SRGBColorSpace` em toda textura de cor (incluindo `CanvasTexture`), e manter linear em `gradientMap` / mapas escalares.
- [ ] Intensidades de `PointLight` e `SpotLight` em **candelas** (`80–600`), nunca `1–3`.
- [ ] `EffectComposer` criado com `WebGLRenderTarget` `HalfFloatType` + `samples: 4` (MSAA) e `OutputPass` sempre como último pass.
- [ ] Contornos por casca invertida; nunca `LineBasicMaterial({ linewidth })`.
- [ ] Chamar `dispose()` em geometrias, materiais e texturas ao descarregar cenas entre atos para não vazar memória GPU durante a renderização de 1.950 frames.
- [ ] Testar frames-chave visualmente via Playwright (`webapp-testing`) antes do render completo (`npx remotion still`).

---

## 10. Regras consolidadas do canal Lógica Torta

Juntam as versões v2, v3 e o resumo do guia original. **Valem sobre qualquer número das seções anteriores.**

1. **Formato:** 1080×1920, 30 fps, H.264, **62 a 82 s**.
2. **Loop aberto** nos primeiros 5 a 12 s, avisando que a resposta vem no fim; fechar no clímax e terminar com pergunta para os comentários.
3. **Takes:** nenhum passa de 3 s (ideal 1,8 a 2,4 s; closes e impactos até 2 s); 28 a 35 cortes. Nunca repetir enquadramento em takes seguidos.
4. **Sempre em movimento:** câmera, objetos ligados à fala e o mascote atuando (parado só em pausa dramática).
5. **Cenário 3D real e distinto a cada ideia.** Proibido "corredor + placa + boneco de frente". O estudo da seção 2 mostra planos longos; aqui eles são quebrados em takes curtos.
6. **Mascote v2 de corpo inteiro, nas cores originais:** cabeça branco-gelo, cabelo castanho-escuro com topete, olho esquerdo semicerrado e direito aberto com brilho, sorriso torto com covinha, **camisa azul royal com gola V, gravata azul-marinho, cinto escuro com fivela dourada**, perninhas de palito, luvas e sapatos escuros, mais um acessório por cenário. Referência: `producoes/logica-torta-teste/referencia-mascote.jpg`.
7. **Zonas:** ação entre 15% e 68% da altura, sem tampar o rosto; legendas até 75%; topo, rodapé e margem direita livres para a interface do app.
8. **Visual, legendas, transições e som:** seções 4.4, 5.1 e 7.

---

## 11. Padrão validado no teste (usar como ponto de partida)

Testado e renderizado em 12,4 s: `producoes/logica-torta-teste/`. **Onde esta seção divergir dos exemplos das seções 6 e 7.1, vale esta.**

### 11.1 Aparência
- **Cenários em cores vivas** (seção 5.1). Do CFDesigner: legendas, `VarreduraAmbar` e som.
- **Vinheta leve** por cima do canvas (camada CSS, até 30% nas bordas). Sem `EffectComposer`, bloom ou desfoque: não foram precisos.
- **Contorno** `#050607` em tudo; anel âmbar no chão destaca o objeto-chave.
- **Legendas:** componente `Legendas` sem alteração (2 linhas, palavra falada em âmbar, base em 24% do rodapé). O personagem e o objeto-chave ficam acima desse bloco.

### 11.2 Ritmo e câmera
- Takes de **1,7 a 2,3 s**, um movimento por take (ponto A → ponto B), ângulo diferente do anterior.
- Sequência que funcionou: plano aberto com o mascote → visão de cima do objeto → frente com a reação → `VarreduraAmbar` → sala (aberto, close, afastando).
- Objeto citado aparece **no instante da palavra** (a tampa quadrada entra em "quadrada?").
- Conferir um quadro de cada take antes do render: cabeça cortada e legenda sobre o objeto foram os dois erros do primeiro corte.

### 11.3 Peças 3D (toon, contorno e câmera)
```tsx
const degraus = (() => {
  const t = new THREE.DataTexture(
    new Uint8Array([95, 165, 225, 255]),
    4,
    1,
    THREE.RedFormat,
  );
  t.minFilter = THREE.NearestFilter;
  t.magFilter = THREE.NearestFilter;
  t.needsUpdate = true;
  return t;
})();

type V3 = [number, number, number];

const Toon: React.FC<{ cor: string }> = ({ cor }) => (
  <meshToonMaterial color={cor} gradientMap={degraus} />
);

/** Caixa com contorno escuro (casca invertida). */
const Bloco: React.FC<{
  t: V3;
  p: V3;
  cor: string;
  r?: V3;
  traco?: number;
}> = ({ t, p, cor, r, traco = 0.018 }) => (
  <group position={p} rotation={r}>
    <mesh castShadow receiveShadow>
      <boxGeometry args={t} />
      <Toon cor={cor} />
    </mesh>
    {traco > 0 ? (
      <mesh>
        <boxGeometry
          args={[t[0] + traco * 2, t[1] + traco * 2, t[2] + traco * 2]}
        />
        <meshBasicMaterial color={TRACO} side={THREE.BackSide} />
      </mesh>
    ) : null}
  </group>
);

const Cilindro: React.FC<{
  raio: number;
  alt: number;
  p: V3;
  cor: string;
  r?: V3;
  traco?: number;
}> = ({ raio, alt, p, cor, r, traco = 0.02 }) => (
  <group position={p} rotation={r}>
    <mesh castShadow receiveShadow>
      <cylinderGeometry args={[raio, raio, alt, 64]} />
      <Toon cor={cor} />
    </mesh>
    <mesh>
      <cylinderGeometry
        args={[raio + traco, raio + traco, alt + traco * 2, 64]}
      />
      <meshBasicMaterial color={TRACO} side={THREE.BackSide} />
    </mesh>
  </group>
);

/** Um movimento de câmera por take, sempre andando (ponto A até ponto B). */
const Camera: React.FC<{
  frame: number;
  dur: number;
  de: V3;
  ate: V3;
  alvoDe: V3;
  alvoAte?: V3;
  fov?: number;
}> = ({ frame, dur, de, ate, alvoDe, alvoAte = alvoDe, fov = 42 }) => {
  const camera = useThree((s) => s.camera) as THREE.PerspectiveCamera;
  useLayoutEffect(() => {
    const k = interpolate(frame, [0, dur], [0, 1], {
      easing: Easing.bezier(0.3, 0.1, 0.4, 1),
      extrapolateRight: "clamp",
    });
    const mix = (a: V3, b: V3) => a.map((v, i) => v + (b[i] - v) * k) as V3;
    camera.fov = fov;
    camera.position.set(...mix(de, ate));
    camera.lookAt(...mix(alvoDe, alvoAte));
    camera.updateProjectionMatrix();
  });
  return null;
};
```

### 11.4 Palco, transição e áudio
```tsx
const Palco: React.FC<{ Cena: React.FC<{ frame: number }> }> = ({ Cena }) => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();
  return (
    <AbsoluteFill>
      <ThreeCanvas
        width={width}
        height={height}
        shadows="percentage"
        gl={{ antialias: true }}
        camera={{ fov: 42, near: 0.1, far: 80 }}
      >
        <Cena frame={frame} />
      </ThreeCanvas>
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(ellipse at 50% 45%, rgba(11,12,14,0) 68%, rgba(11,12,14,.3) 100%)",
        }}
      />
    </AbsoluteFill>
  );
};

const TesteBueiro: React.FC = () => (
  <AbsoluteFill style={{ background: c.void }}>
    <Sequence durationInFrames={CORTE + 20}>
      <Palco Cena={Rua} />
    </Sequence>
    <Sequence from={CORTE}>
      <VarreduraAmbar>
        <Palco Cena={Sala} />
      </VarreduraAmbar>
    </Sequence>
    <Legendas captions={fala} />
    <Html5Audio src={staticFile("entrada/bueiro/voz.wav")} />
  </AbsoluteFill>
);
```

### 11.5 Mascote
- Desenhado em `<canvas>` 512×1024 e usado como textura num plano 1:2, pivô nos pés. Código completo: `producoes/logica-torta-teste/mascote.tsx`.
- Material `meshBasicMaterial` com `toneMapped={false}` (as cores saem iguais à referência), `alphaTest` e `customDepthMaterial` para a sombra.
- Braços e pernas pretos com um filete branco por fora, para não sumirem em fundo escuro.
- Animação em 15 fps e um pulinho de entrada nos primeiros 8 frames de cada take.
- Poses prontas: `cintura`, `duvida`, `lampada`, `queixo`. Caras: `maroto`, `preocupado`, `feliz`.

### 11.6 Legendas e render
- Transcrever a narração, **revisar a grafia** ("bueiro", "por que") e tirar pontos finais.
- Áudio final medido: −14,4 LUFS, pico −1,5 dBFS.
- Cada produção tem um `entrada.tsx` próprio, para renderizar sem depender da mídia das outras:
```bash
npx remotion render producoes/<nome>/entrada.tsx <id> out/<nome>.mp4 --gl=angle --browser-executable=/opt/pw-browsers/chromium
```

