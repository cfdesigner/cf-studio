# Skills do CF Studio para baixar

Todas as skills do dono, prontas para instalar em outros lugares.

- `todas-as-skills.zip`: todas juntas (descompacte dentro de `.claude/skills/`).
- `individuais/<nome>.zip`: uma skill por arquivo (cada zip traz a pasta da skill com o `SKILL.md`).

## Como instalar

- **Claude Code (projeto):** descompacte em `<projeto>/.claude/skills/`.
- **Claude Code (todos os projetos):** descompacte em `~/.claude/skills/`.
- **Claude.ai / app:** Configurações → Capacidades → Skills → enviar o zip individual.

## Quais são

**Do dono (produção audiovisual):** marca (reúne as antigas auditoria-de-marca e criar-design-system), conteudo-viral, design-systems, legendas, plano-de-edicao, producao-de-video, video-tiago-lemos, whisper, personagem-hiper-realista, seedance2-director.

**Remotion:** remotion-best-practices, -captions, -create, -docs, -interactivity, -license, -maps, -markup, -multimedia, -render, -saas, -studio, -upgrade.

**Da conta (Anthropic):** docs, docx, pdf, pptx, xlsx, skill-creator, deep-research, google-workspace, morning, import-memory, computer-use, chrome-browser, built-in-browser.

Para atualizar os zips depois de mexer numa skill: `bash scripts/empacotar-skills.sh`.

Atenção: skills que citam caminhos do repositório (ex.: `design-systems/`, `scripts/`) só funcionam por completo dentro do CF Studio.
