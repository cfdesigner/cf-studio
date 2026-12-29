#!/usr/bin/env python3
"""LUT 3D "outono petróleo": sombras e verdes em azul-petróleo, folhas e luz em dourado, imagem escura e contrastada.

Tirado de um vídeo de referência do dono (acampamento, 29/12/2026). Trabalha em OKLCh: gira o matiz por faixa de cor,
em vez de só tingir a imagem, por isso o laranja e a pele ficam no lugar enquanto o verde muda.

Uso:     python3 scripts/lut-outono-petroleo.py saida.cube [--expo -0.7] [--forca 1.0] [--tamanho 65]
Aplicar: ffmpeg -i in.mov -vf "format=gbrp10le,lut3d=file=saida.cube:interp=tetrahedral" ...
"""
import argparse
import numpy as np

M1 = np.array([[.4122214708, .5363325363, .0514459929], [.2119034982, .6806995451, .1073969566], [.0883024619, .2817188376, .6299787005]])
M2 = np.array([[.2104542553, .7936177850, -.0040720468], [1.9779984951, -2.4285922050, .4505937099], [.0259040371, .7827717662, -.8086757660]])
suave = lambda x, a, b: (lambda t: t * t * (3 - 2 * t))(np.clip((x - a) / (b - a), 0, 1))
lin = lambda x: np.where(x <= .04045, x / 12.92, ((x + .055) / 1.055) ** 2.4)
gam = lambda x: np.where(x <= .0031308, x * 12.92, 1.055 * np.maximum(x, 1e-9) ** (1 / 2.4) - .055)


def faixa(h, centro, largura):
    """Peso suave (1 no centro, 0 na borda) de uma faixa de matiz, em graus."""
    d = np.abs((h - centro + 180) % 360 - 180)
    return 1 - suave(d, largura * .35, largura)


def aplica(rgb, expo):
    x = lin(np.clip(rgb, 0, 1)) * 2 ** expo
    lab = np.cbrt(x @ M1.T) @ M2.T
    L, a, b = lab[..., 0], lab[..., 1], lab[..., 2]
    C, h = np.hypot(a, b), np.degrees(np.arctan2(b, a)) % 360
    cor = suave(C, .015, .07)                       # cinzas não giram

    # Contraste: aprofunda as sombras e segura o branco
    L = L + .20 * (L - .50) * np.exp(-((L - .50) / .30) ** 2) - .035 * (1 - suave(L, 0, .55))

    verde = faixa(h, 135, 42) * cor                 # mata
    amarelo = faixa(h, 98, 26) * cor                # folha ao sol, água dourada
    laranja = faixa(h, 58, 34) * cor
    azul = faixa(h, 245, 55) * cor                  # céu e mar
    sol = suave(L, .34, .60)                        # verde claro vira dourado, verde escuro vira petróleo

    alvo_verde = 200 + (80 - 200) * sol
    dh = verde * (alvo_verde - h) * .85
    dh = dh + amarelo * (1 - verde) * (72 - h) * .75
    dh = dh + azul * (228 - h) * .60
    h2 = h + dh
    ganho = 1 - verde * (.50 - .38 * sol) - azul * .38 + laranja * .14 - amarelo * (1 - verde) * .10
    C = C * ganho
    L = L - azul * .055 * suave(L, .35, .75) - verde * .02

    a, b = C * np.cos(np.radians(h2)), C * np.sin(np.radians(h2))
    sombra = 1 - suave(L, .12, .58)
    luz = suave(L, .42, .80) * (1 - azul)             # luz de fim de tarde, sem sujar o céu
    a = a - .016 * sombra * (1 - .7 * laranja) + .009 * luz
    b = b - .022 * sombra * (1 - .7 * laranja) + .026 * luz
    preto = suave(L, 0, .10)                        # preto puro continua neutro
    a, b = a * preto, b * preto

    x = (np.stack([L, a, b], -1) @ np.linalg.inv(M2).T) ** 3 @ np.linalg.inv(M1).T
    return np.clip(gam(np.maximum(x, 0)), 0, 1)


if __name__ == "__main__":
    p = argparse.ArgumentParser()
    p.add_argument("saida")
    p.add_argument("--expo", type=float, default=-.7, help="exposição em stops, antes da cor")
    p.add_argument("--forca", type=float, default=1.0, help="0 = original, 1 = efeito inteiro")
    p.add_argument("--tamanho", type=int, default=65)
    o = p.parse_args()
    g = np.linspace(0, 1, o.tamanho)
    B, G, R = np.meshgrid(g, g, g, indexing="ij")
    rgb = np.stack([R, G, B], -1).reshape(-1, 3)
    out = rgb + (aplica(rgb, o.expo) - rgb) * o.forca
    with open(o.saida, "w") as f:
        f.write(f'TITLE "outono petroleo"\nLUT_3D_SIZE {o.tamanho}\n')
        np.savetxt(f, out, fmt="%.6f")
