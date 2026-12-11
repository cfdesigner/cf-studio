# Motion Library (sem marca, sem dependências)

Baseada na engenharia reversa em `docs/hideworks-reverse-engineering/`. Reimplementa os *comportamentos* (não o código nem a marca de referência). Independente de cor e fonte: sobrescreva as variáveis `--mo-*`.

## Como usar
```html
<link rel="stylesheet" href="motion/motion.tokens.css">
<script src="motion/motion.config.js"></script>
<script src="motion/motion.js"></script>
```
| Atributo / classe | Efeito |
|---|---|
| `data-reveal="up|up-sm|down|left|right|scale|fade|blur"` | Entrada ao rolar. `data-delay`, `data-duration` (s). `data-group` escalona elementos que entram juntos |
| `data-split="letter|word"` | Texto letra/palavra com blur + subida (mantém `<br>` e `aria-label`) |
| `data-parallax=".12"` | Parallax leve (fator) |
| `.mo-arrow` + `.mo-ico` | Botão com duas setas que trocam no hover (injete 2 SVGs em `.mo-ico`, ver demo) |
| `.mo-marquee` > `.mo-track` | Faixa infinita com máscara. `data-speed`, `data-gap`, `data-pause`, `data-reverse` |
| `.mo-expand` > `.mo-card` | Cards que expandem no hover (≥1200 px com mouse), com bolinhas de variação (clip-path) |
| `.mo-header` | Cabeçalho fixo; fundo com blur aparece ao rolar |

Valores base (tokens): curva `cubic-bezier(.22,1,.36,1)`, entradas 0,7 s, subida 12/24/40 px, blur 4/8/10 px, expansão 2,4×. Ajustes globais em `motion.config.js`.

## Regras
- Só anima `transform`, `opacity`, `filter`. Sem JS, o conteúdo fica visível.
- `prefers-reduced-motion`: tudo aparece sem animar, marquee e parallax param.
- Valores marcados como "inferido" na doc (stagger de letra 0,03 s, velocidade do marquee 28–30 s) são **ajustáveis**: calibrar vendo a página.

## Demonstração
`motion-demo.html` (abrir no navegador). Usa fotos do portfólio da Ruaria.

## Ainda não aplicado
Nenhuma página do site (`site-home-v3-noite.html` etc.) usa a biblioteca ainda. Próximo passo: escolher onde aplicar.
