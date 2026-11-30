# Prompt Master

Biblioteca de prompts de IA (personagens, cenas, upscale, bancos de consistência e vídeo), no visual do CF Designer. Origem: `Prompt_Master.docx` do dono.

## Arquivos

- `prompt-master.html`: **a página final**, arquivo único (logo e dados dentro). Abre em qualquer navegador e pode ser enviada a alguém. Botão de copiar em cada prompt, busca, tema escuro/claro.
- `prompt-master-visual.html`: **versão visual**, uma imagem de exemplo por prompt (clique para ver e copiar o prompt). Arquivo único, imagens dentro.
- `imagens/`: as 21 imagens de exemplo (WebP), geradas no Magnific (Seedream 5.5, 1k, 25 créditos cada). O nome do arquivo é o `id` do prompt.
- `gerar_visual.py`: monta a versão visual.
- `estilos.py`: o banco de estilos artísticos (15 estilos, origem: `Estilos_Artísticos_para_Animação.docx`), que aparece como um card em "Estilo e cena", com copiar em cada estilo.
- `prompts.py`: **os prompts**. É aqui que se edita ou acrescenta.
- `gerar.py`: monta o HTML a partir do `prompts.py`.

## Como acrescentar ou corrigir um prompt

1. Edite `prompts.py` (copie um bloco existente: `id`, `titulo`, `quando`, `ferramentas`, `texto`, e se quiser `traducao` e `dica`).
2. Rode `python3 materiais/prompt-master/gerar.py`.
3. Para a versão visual, ponha `imagens/<id>.webp` e rode `python3 materiais/prompt-master/gerar_visual.py`.
4. Se a página estiver publicada como artefato, republique.

Trechos entre `[colchetes]` ou `{chaves}` aparecem em âmbar na página: são os campos que a pessoa troca antes de usar.

## Seções

01 Estilo e cena · 02 Upscale e retextura · 03 Fotos realistas e cenas · 04 Bancos de consistência · 05 Animação e vídeo. Mais a "cola rápida" com os blocos que se repetem em quase todos os prompts (luz, composição, realismo, câmera, consistência).

## Ajustes feitos no texto original

- "Fundo banco" virou "Fundo branco" (banco de emoções).
- "troços fiel à realidade" virou "traços fiéis à realidade" (foto de pessoas reais).
- "deixa o fundo branco" virou "deixe o fundo branco" (banco de objeto).
- **Para o dono conferir:** no Upscale 2 está "Lente cine 12.8" (provavelmente f/2.8); mantido como no original.
