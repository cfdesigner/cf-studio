# Receitas de edição do Scarlet (material de consulta)

Origem: github.com/Forward-Future/scarlet (Forward Future, Matthew Berman), licença MIT, copiadas em 21/12/2026.

**Não são skills ativas do Claude Code.** O Scarlet é um editor de vídeo com IA para desktop (Tauri) e estas 32 receitas (`receitas/<nome>/SKILL.md`) chamam ferramentas do próprio aplicativo (`dialogue_scan`, `lip_sync`, `timeline_join_audit`...). A pasta fica em `materiais/` justamente para o Claude Code não tentar executá-las.

Como usar: ler uma receita como **critério de edição** (o que cortar, o que proteger, quanto segurar uma pausa) ao fazer o plano de edição (`plano-de-edicao`) ou o corte de pausas (`scripts/cortar-pausas.py`). As mais úteis: `dialogue-pass`, `talking-head`, `punch-in`, `short`, `hook`, `add-captions`, `clean-up-audio`.

Se o dono quiser, uma receita vira skill de verdade (adaptada às nossas ferramentas e regras do `CLAUDE.md`).
O app em si (macOS, Windows, Ubuntu): github.com/Forward-Future/scarlet/releases. Atenção: a versão empacotada envia telemetria anônima (PostHog) por padrão.
