#!/usr/bin/env python3
"""Recorta a pessoa de um trecho de vídeo (Robust Video Matting) e grava 001.png, 002.png... para o efeito holofote.

Receita aprovada: modelo rvm_resnet50_fp32.onnx, entrada em 4K, downsample 0.15, aquecimento nos primeiros quadros,
cor de borda "descontaminada" (sem halo do fundo), só a maior mancha (a pessoa) e redução para 1080x1920.
O --fps tem que ser o MESMO da composição.

  python3 scripts/recortar-video-rvm.py video.mov public/entrada/pessoa-x --modelo rvm50.onnx --inicio 0.6 --duracao 2.25 --fps 30
"""
import argparse, os, subprocess, tempfile
import cv2
import numpy as np
import onnxruntime as ort

p = argparse.ArgumentParser()
p.add_argument("video"); p.add_argument("saida")
p.add_argument("--modelo", required=True)
p.add_argument("--inicio", type=float, default=0)
p.add_argument("--duracao", type=float, required=True)
p.add_argument("--fps", type=float, default=30)
p.add_argument("--downsample", type=float, default=0.15)
a = p.parse_args()

os.makedirs(a.saida, exist_ok=True)
with tempfile.TemporaryDirectory() as tmp:
    subprocess.run(["ffmpeg", "-v", "error", "-ss", str(a.inicio), "-t", str(a.duracao), "-i", a.video,
                    "-vf", f"fps={a.fps}", f"{tmp}/%04d.png"], check=True)
    quadros = sorted(os.listdir(tmp))
    s = ort.InferenceSession(a.modelo, providers=["CPUExecutionProvider"])
    rec = [np.zeros((1, 1, 1, 1), np.float32)] * 4

    def roda(nome):
        global rec
        im = cv2.imread(f"{tmp}/{nome}")
        x = (im[:, :, ::-1].astype(np.float32) / 255).transpose(2, 0, 1)[None].copy()
        o = s.run(None, dict(src=x, r1i=rec[0], r2i=rec[1], r3i=rec[2], r4i=rec[3],
                             downsample_ratio=np.array([a.downsample], np.float32)))
        rec = o[2:]
        return im, o[0][0].transpose(1, 2, 0)[:, :, ::-1], o[1][0, 0]

    for nome in reversed(quadros[:8]):  # aquecimento da memória do modelo
        roda(nome)
    for i, nome in enumerate(quadros, 1):
        im, fgr, alfa = roda(nome)
        alfa = np.clip((alfa - 0.04) / 0.92, 0, 1)
        n, rotulos, stats, _ = cv2.connectedComponentsWithStats((alfa > 0.25).astype(np.uint8), 8)
        if n > 1:
            maior = 1 + int(np.argmax(stats[1:, cv2.CC_STAT_AREA]))
            alfa = alfa * cv2.dilate((rotulos == maior).astype(np.uint8), np.ones((41, 41), np.uint8))
        # no miolo usa o original; na borda, a cor já limpa do fundo (reduz com alfa pré-multiplicado)
        peso = np.clip((alfa - 0.9) / 0.1, 0, 1)[..., None]
        cor = im / 255 * peso + np.clip(fgr, 0, 1) * (1 - peso)
        h, w = alfa.shape
        pre = (cor * alfa[..., None]).astype(np.float32)
        alfa = alfa.astype(np.float32)
        if w > 1080:
            tam = (1080, round(h * 1080 / w))
            pre = cv2.resize(pre, tam, interpolation=cv2.INTER_AREA)
            alfa = cv2.resize(alfa, tam, interpolation=cv2.INTER_AREA)
        cor = np.clip(pre / np.maximum(alfa, 1e-4)[..., None], 0, 1)
        rgba = (np.dstack([cor, alfa]) * 255 + 0.5).astype(np.uint8)
        cv2.imwrite(f"{a.saida}/{i:03d}.png", rgba)
        print(f"{i}/{len(quadros)}", flush=True)
