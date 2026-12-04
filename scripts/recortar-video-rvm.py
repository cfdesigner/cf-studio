#!/usr/bin/env python3
"""Recorta a pessoa de um trecho de vídeo com Robust Video Matting (grátis, só CPU).

Receita usada no efeito `holofote`. Gera 001.png, 002.png... com transparência.
Uso: python3 scripts/recortar-video-rvm.py <video> <pasta> --modelo rvm.onnx --duracao 3 [--inicio 0] [--fps 30]
Modelo: https://github.com/PeterL1n/RobustVideoMatting/releases/download/v1.0.0/rvm_mobilenetv3_fp32.onnx
Dependências: numpy, onnxruntime, opencv-python-headless, ffmpeg.
"""
import argparse
import glob
import os
import subprocess
import tempfile

import cv2
import numpy as np
import onnxruntime as ort

ap = argparse.ArgumentParser()
ap.add_argument("video")
ap.add_argument("saida")
ap.add_argument("--modelo", required=True)
ap.add_argument("--inicio", type=float, default=0)
ap.add_argument("--duracao", type=float, required=True)
ap.add_argument("--fps", type=int, default=30)
a = ap.parse_args()

os.makedirs(a.saida, exist_ok=True)
with tempfile.TemporaryDirectory() as tmp:
    subprocess.run(["ffmpeg", "-v", "error", "-ss", str(a.inicio), "-t", str(a.duracao), "-i", a.video,
                    "-vf", f"fps={a.fps},scale=1080:1920", os.path.join(tmp, "%03d.png")], check=True)
    sessao = ort.InferenceSession(a.modelo)
    rec = [np.zeros((1, 1, 1, 1), np.float32)] * 4
    for p in sorted(glob.glob(os.path.join(tmp, "*.png"))):
        im = cv2.imread(p)
        x = (im[:, :, ::-1].astype(np.float32) / 255).transpose(2, 0, 1)[None].copy()
        o = sessao.run(None, dict(src=x, r1i=rec[0], r2i=rec[1], r3i=rec[2], r4i=rec[3],
                                  downsample_ratio=np.array([0.3], np.float32)))
        rec = o[2:]
        cv2.imwrite(os.path.join(a.saida, os.path.basename(p)), np.dstack([im, (o[1][0, 0] * 255).astype(np.uint8)]))
