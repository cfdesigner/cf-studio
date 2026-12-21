# Testes das skills instaladas (21/12/2026)

- `threejs-referencia/`: cena Three.js (nó em bronze, anéis, partículas) filmada em 9:16, 10 s, com Playwright. Rodar um servidor estático na raiz do `index.html` e `python3 render.py` (precisa de Chromium e ffmpeg). Vídeo fica em `out/` (não versionado).
- `webapp-testing`: `with_server.py` sobe o servidor e roda o script Playwright; use `127.0.0.1`, não `localhost`.
- `rea-video`: CLI instalado por `scripts/instalar-rea-video.sh`; sem VLM, rodar `review` e `apply-review` olhando os quadros.
- `watch`: `scripts/frames.py` extrai quadros; o modo completo precisa de `yt-dlp` e de transcrição (Whisper ou Gemini).
