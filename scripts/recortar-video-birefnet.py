#!/usr/bin/env python3
"""Recorta a pessoa de um trecho de vídeo com BiRefNet (rembg `birefnet-portrait`) e grava 001.png, 002.png... (RGBA, 1080x1920).
Mais limpo que o RVM em corpo inteiro sentado (pernas cruzadas, short, braços). Mais lento (CPU).
O --fps tem que ser o MESMO da composição. Fica só a maior mancha (a pessoa).

  /opt/recorte-venv/bin/python scripts/recortar-video-birefnet.py video.mov public/entrada/pessoa-x --inicio 5.4 --duracao 2.47 --fps 30
"""
import argparse, os, subprocess, tempfile
import cv2, numpy as np
from rembg import new_session, remove

p = argparse.ArgumentParser()
p.add_argument("video", help="vídeo, ou uma pasta de quadros 0001.png... já em 1080x1920"); p.add_argument("saida")
p.add_argument("--inicio", type=float, default=0)
p.add_argument("--duracao", type=float, default=0)
p.add_argument("--modelo", default="birefnet-general-lite", help="birefnet-general-lite (rápido) ou birefnet-portrait (mais lento, usa muita memória)")
p.add_argument("--fps", type=float, default=30)
p.add_argument("--primeiro", type=int, default=1, help="primeiro quadro a gerar (para dividir o trabalho)")
p.add_argument("--ultimo", type=int, default=10**9)
a = p.parse_args()
os.makedirs(a.saida, exist_ok=True)
sess = new_session(a.modelo)
with tempfile.TemporaryDirectory() as tmp:
    if os.path.isdir(a.video):
        tmp = a.video
    else:
        subprocess.run(["ffmpeg", "-v", "error", "-ss", str(a.inicio), "-t", str(a.duracao), "-i", a.video,
                        "-vf", f"fps={a.fps},scale=1080:1920:flags=lanczos", f"{tmp}/%04d.png"], check=True)
    nomes = sorted(os.listdir(tmp))
    for i, nome in enumerate(nomes, 1):
        if i < a.primeiro or i > a.ultimo:
            continue
        im = cv2.imread(f"{tmp}/{nome}")
        alfa = remove(cv2.cvtColor(im, cv2.COLOR_BGR2RGB), session=sess, only_mask=True).astype(np.float32) / 255
        n, rot, st, _ = cv2.connectedComponentsWithStats((alfa > 0.5).astype(np.uint8), 8)
        if n > 1:
            maior = 1 + int(np.argmax(st[1:, cv2.CC_STAT_AREA]))
            alfa = alfa * cv2.dilate((rot == maior).astype(np.uint8), np.ones((15, 15), np.uint8))
        alfa = np.clip((alfa - 0.05) / 0.9, 0, 1)
        alfa = cv2.erode(alfa, np.ones((2, 2), np.uint8))  # tira o halo do fundo na borda
        rgba = np.dstack([im, (alfa * 255 + 0.5).astype(np.uint8)])
        cv2.imwrite(f"{a.saida}/{i:03d}.png", rgba)
        print(f"{i}/{len(nomes)}", flush=True)
