---
name: producao-de-video
description: Use quando o usuário pedir para criar, montar ou editar um vídeo ou peça animada (Reels, Shorts, abertura, vinheta, vídeo com legenda). Fluxo geral de uma produção neste repositório master: escolher o design system, planejar, montar no Remotion, conferir, renderizar e entregar.
---

# Fluxo de uma produção

1. **Design system:** qual? (skill `design-systems`). Se o usuário não disse, pergunte. Leia o `README.md` e o `DESIGN-SYSTEM.md` dele.
   1b. **Material bruto?** Siga a skill `plano-de-edicao` (analisa, monta o plano, mostra e espera aprovação) antes de montar.
2. **Brief rápido** (só o que faltar): formato (vertical 1080×1920 / horizontal 1920×1080), duração, textos, imagens/logo, música. Não pergunte o que já está na ficha.
3. **Pasta da produção:** `producoes/<nome>/` com a composição. Registre em `producoes/index.tsx` (uma `<Composition>` com `id` único). Use só componentes e efeitos do design system escolhido.
4. **Vídeo com fala ou pedido de legenda:** siga a skill `legendas` (transcreve sozinho, sugere frases de efeito, espera aprovação).
4b. **Texto atrás da pessoa** (frase de efeito grande atrás da cabeça, pessoa recortada por cima): recorte com `scripts/recortar-pessoa.py` e use o `TextoAtras` do CFDesigner (`tecnicas/recorte-pessoa/README.md`, `design-systems/cfdesigner/docs/efeitos.md`). Só o trecho que precisa; mostrar o quadro ao dono.
4c. **Texto preso à cena** (parapeito, parede, atrás de árvore): `tecnicas/texto-no-plano/README.md` (`scripts/rastrear-plano.py --refinar`, `scripts/mascara-arvore.py`). Conferir o rastreio em vários quadros antes de renderizar.
5. **Conferir:** renderize 2–3 quadros-chave (`npx remotion still ... --frame=N`) e olhe antes de renderizar o vídeo. Teste um quadro de cada tipo de elemento (legenda, terceiro, número, fecho). **Rode a auditoria de quadro abaixo em cada quadro** e corrija antes de mostrar ao dono.

## Auditoria de quadro (passa/falha, antes de mostrar qualquer coisa)

Olhe o still de verdade (abra a imagem), não só o código. Para cada quadro, responda passa ou falha; se falhar, corrija e renderize de novo. Só mostre ao dono quando tudo passar. As regras vêm do `CLAUDE.md` e do `DESIGN-SYSTEM.md`; aqui é só o roteiro de conferência.

1. **Rosto livre:** nenhuma caixinha, gráfico, título ou palavra na frente do rosto de ninguém.
2. **Zona segura (9:16):** texto e elementos importantes longe das bordas, onde a interface do Instagram (nome, legenda, botões) cobre a tela. Como referência aproximada em 1080×1920: margem de ~250 px no topo, ~340 px embaixo e ~120 px à direita. Ajustar se o dono corrigir.
3. **Contraste e legibilidade:** o texto lê em 1 segundo sobre o fundo daquele quadro (vinheta preta onde houver texto sobre foto); texto de apoio pequeno, mas legível no celular.
4. **Hierarquia:** um elemento principal manda no quadro; o resto é apoio, menor e mais suave. Nada competindo com o principal.
5. **Alinhamento:** blocos alinhados entre si e centralizados no espaço livre, sem peças "quase" alinhadas.
6. **Entrelinha:** curta, conforme a regra do `CLAUDE.md`; complemento em outra linha.
7. **Pontuação e limpeza:** sem ponto final nem reticências em legenda; sem REC/timecode/fps; sem texto sobrando.
8. **Proibido do design system:** conferir a lista "Proibido neste design system" e o que evita cara de template.
9. **Inclinação:** caixinhas inclinadas viradas para o centro da imagem.
6. **Escolhas visuais novas** (não cobertas pela ficha): mostre em imagem e peça aprovação. Depois registre na ficha do design system.
7. **Renderizar e entregar:** `npx remotion render <id> out/<nome>.mp4 --browser-executable=/opt/pw-browsers/chromium` e envie o MP4 na conversa. Nunca versione o vídeo.
8. **Salvar:** commit no `main` com o código da produção (não os vídeos).

Regras do dono: `CLAUDE.md`. Se faltar algo na ficha do design system, não improvise por conta: pergunte ou proponha e aprove.
