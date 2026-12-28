# DNA visual (moodboard → ficha de estilo)

O DNA visual define como são as **imagens geradas por IA**, para que cenas feitas em dias e ferramentas diferentes pareçam da mesma pessoa. **Não substitui o design system**: legenda, transição, tipografia e fecho continuam vindo dele, e a paleta da ficha precisa conviver com a dele.

## Passo a passo

1. **Já existe ficha?** Procurar em `dna/`. Se existir, usar. Estética nova só quando o dono pedir: o reconhecimento vem da repetição.
2. **Garimpo no Pinterest.** O Claude sugere, **sem o dono precisar pedir**, de 3 a 5 combinações prontas para colar (formato em "Como sugerir as buscas"). O dono cola, olha e salva o que gostar.
3. **Escolha.** 4 a 6 imagens parecidas entre si (2 ou 3 já servem). Olhar cor, textura e luz, **não o assunto**.
4. **Leitura (Claude).** Abrir as imagens, anotar o que se repete e separar o que só aparece em uma. Se não combinarem, dizer qual destoa e pedir outra. Medir as cores nas imagens, não chutar o hex.
5. **Ficha.** Preencher o modelo e salvar em `dna/<nome>.json`. Não versionar as imagens do Pinterest (são de terceiros): guardar só a ficha.
6. **Teste.** Escrever 3 prompts de assuntos bem diferentes com a mesma ficha (pessoa, lugar, objeto). O dono gera onde preferir; no Magnific só se ele pedir, com custo antes. Aprovada quando as três parecem da mesma série.
7. **Uso.** Prompt = cena + `prompt_base` + `evitar`. Mandar também 1 ou 2 imagens **aprovadas no teste** como referência: a ficha orienta, mas cada ferramenta interpreta do seu jeito.

## Como sugerir as buscas

Logo depois do conceito aprovado, entregar de **3 a 5 combinações**, cada uma em bloco de código próprio (copiar com um toque), assim:

> **1. Nome curto do clima** (recomendada)
> `Super 8 film muted tones golden hour`
> Textura: grão de filme caseiro · Cor: tons apagados · Luz: fim de tarde
> Por que combina: uma frase ligando ao conceito

Regras:

- Em inglês; cada combinação junta **uma textura + uma cor + uma luz**. Autor ou estética com nome só quando ajudar, no lugar de um dos termos ou no fim.
- As opções precisam ser **diferentes entre si** (não variações da mesma), com a recomendada primeiro.
- Escolher pelo **conceito e pela emoção** da peça, e traduzir cada termo em português simples.
- Uma delas puxa para o território do dono, **variando conforme a ideia** (praia, forró, maracatu, natureza, bastidores...), nunca o mesmo tema por padrão. O tema pode ir em português.
- Se a busca vier pobre, tirar um termo; se vier genérica, trocar a textura ou somar um autor.
- Se já houver ficha aprovada em `dna/`, não sugerir estética nova: no máximo buscas de enquadramento e cenário dentro dela.
- Fechar com o pedido: "salve de 4 a 6 imagens parecidas entre si e me mande".

## Modelo da ficha

Descrições em inglês (as ferramentas entendem melhor); chaves em português.

```json
{
  "nome": "",
  "status": "rascunho | aprovada",
  "estilo": "",
  "realismo": "",
  "paleta": [
    { "papel": "principal", "nome": "", "hex": "" },
    { "papel": "secundaria", "nome": "", "hex": "" },
    { "papel": "fundo", "nome": "", "hex": "" },
    { "papel": "sombra", "nome": "", "hex": "" },
    { "papel": "luz", "nome": "", "hex": "" }
  ],
  "luz": { "tipo": "", "comportamento": "" },
  "texturas": [],
  "camera": { "lente": "", "enquadramento": "", "profundidade": "", "foco": "" },
  "clima": [],
  "marca_pessoal": "elemento do território do dono que se repete",
  "prompt_base": "",
  "evitar": ""
}
```

Regras do repositório que entram na câmera: planos de ambiente em três quartos e amplos (~28mm).

## Termos de busca

- **Textura:** VHS aesthetic, analog horror, found footage, Super 8 film, 16mm film grain, 35mm film still, halation (brilho avermelhado em volta da luz), light leaks, film burn, expired film, lomography, CRT scanlines, datamosh, risograph print, halftone, Kodak Portra, Cinestill 800T
- **Cor:** cinematic color grading, movie color palette, teal and orange, bleach bypass (dessaturado e contrastado), muted tones, desaturated aesthetic, technicolor, neon noir, synthwave palette, sepia aesthetic
- **Luz:** chiaroscuro (claro e escuro extremos), Rembrandt lighting, neon lighting, god rays, volumetric light, low key lighting, backlit silhouette, golden hour
- **Autores (estudar o padrão, não copiar a imagem):** Wes Anderson, Wong Kar-wai, Roger Deakins, David Fincher, Gaspar Noé, Kubrick one-point perspective, Gregory Crewdson, Todd Hido, Saul Leiter, Alex Prager, Guy Bourdin, Nan Goldin
- **Estéticas com nome:** liminal spaces, dark academia, blade runner aesthetic, Y2K aesthetic, vaporwave, brutalism, weirdcore, dreamcore, maximalism, cottagecore

Fórmulas: `[tema] + aesthetic` · `[década] + [aparelho]` · `[obra] + cinematography` · `[emoção] + film photography` · `[autor] + photography`

Autor serve para **buscar**; no prompt, descrever cor, luz e lente em vez de citar o nome.

"Light leaks" aqui é termo de busca e de imagem; o efeito `light leak` do Remotion continua proibido (`CLAUDE.md`).
