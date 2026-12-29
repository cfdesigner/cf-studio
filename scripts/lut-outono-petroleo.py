#!/usr/bin/env python3
"""LUT 3D "outono petróleo": banho azul-esverdeado em tudo, quente só no que já é laranja, amarelo ou folha ao sol.

Tirado de um vídeo de referência do dono (acampamento, 29/12/2026). Trabalha em OKLCh, por faixa de matiz.
Lição da 1ª versão (recusada): não aquecer as luzes; na referência até a luz e a pedra são azul-esverdeadas.

Uso:     python3 scripts/lut-outono-petroleo.py saida.cube [--versao petroleo|azul] [--expo -0.7] [--chao 0.65] [--planta 1] [--forca 1.0]
         expo: cena de sol aberto -0.95 (praia), mata com sombra -0.5 (cachoeira). Alvo: luminância média ~30 a 35 de 100.
Aplicar, com o acabamento (brilho suave e vinheta; a vinheta PRECISA de rgb24, em gbrp ela deixa os cantos cinza):
  ffmpeg -i in.mov -vf "scale=1080:1920,format=gbrp10le,lut3d=file=saida.cube:interp=tetrahedral,split[x][y];
    [y]scale=270:480,gblur=sigma=7,scale=1080:1920,format=gbrp10le[z];[x][z]blend=all_mode=screen:all_opacity=0.12,
    format=rgb24,vignette=angle=0.36,noise=alls=3:allf=t,scale=out_color_matrix=bt709:out_range=tv,format=yuv420p" ...
"""
import argparse
import numpy as np

M1 = np.array([[.4122214708, .5363325363, .0514459929], [.2119034982, .6806995451, .1073969566], [.0883024619, .2817188376, .6299787005]])
M2 = np.array([[.2104542553, .7936177850, -.0040720468], [1.9779984951, -2.4285922050, .4505937099], [.0259040371, .7827717662, -.8086757660]])
suave = lambda x, a, b: (lambda t: t * t * (3 - 2 * t))(np.clip((x - a) / (b - a), 0, 1))
lin = lambda x: np.where(x <= .04045, x / 12.92, ((x + .055) / 1.055) ** 2.4)
gam = lambda x: np.where(x <= .0031308, x * 12.92, 1.055 * np.maximum(x, 1e-9) ** (1 / 2.4) - .055)


VERSOES = {
    # banho: quanto o neutro vai para o azul-esverdeado (a, b do OKLab); mata/ceu: matiz de destino em graus
    "petroleo": dict(banho=(-.027, -.014), mata=202, ceu=218, croma_mata=1.0, croma_ceu=.78, quente=1.22),
    "azul": dict(banho=(-.016, -.026), mata=216, ceu=234, croma_mata=.90, croma_ceu=.82, quente=1.20),
}


def aplica(rgb, expo, v, chao=0.0, planta=0.0):
    """O banho frio cobre sombra, meio-tom e luz; só o que já é laranja ou amarelo forte continua quente."""
    x = lin(np.clip(rgb, 0, 1)) * 2 ** expo
    lab = np.cbrt(x @ M1.T) @ M2.T
    L, a, b = lab[..., 0], lab[..., 1], lab[..., 2]
    C, h = np.hypot(a, b), np.degrees(np.arctan2(b, a)) % 360
    L0, C0, h0 = L, C, h
    cor = suave(C, .015, .06)                       # cinzas não giram

    # Luz: sombra profunda sem esmagar, branco contido (a referência quase não tem branco)
    L = L + .20 * (L - .46) * np.exp(-((L - .48) / .30) ** 2)
    L = np.where(L > .70, .70 + (L - .70) * .85, L)

    # medido nos vídeos do dono: folha entre 108 e 131 graus, água dourada entre 84 e 106; com planta=1 o corte fica no meio
    c1, c2 = 104 - 5 * planta, 128 - 17 * planta
    cor_folha = cor + (suave(C, .006, .025) - cor) * planta
    verde = suave(h, c1, c2) * (1 - suave(h, 165, 190)) * cor_folha
    amarelo = suave(h, 78, 92) * (1 - suave(h, c1, c2)) * cor
    azul = suave(h, 165, 190) * (1 - suave(h, 275, 300)) * suave(C, .008, .03)
    areia = suave(h, 25, 45) * (1 - suave(h, 95, 115)) * suave(C, .006, .02) * suave(L, .50, .72)   # chão claro ao sol
    # quente de verdade: laranja ou amarelo com saturação; areia e pedra clara ficam de fora
    quente = np.clip((suave(h, 5, 30) * (1 - suave(h, 78, 92)) * suave(C, .022, .085)) + amarelo * suave(C, .035, .10), 0, 1)

    folha = verde * suave(L, .36, .62) * suave(C, .04, .11) * (1 - .75 * suave(h, 122, 142))   # só a folha ao sol doura
    # planta: 0 = mata azul-esverdeada da referência, 1 = verde de planta
    folha = folha * (1 - .92 * planta)
    mata = v["mata"] + (136 - v["mata"]) * planta
    vivo = planta * suave(h, c1, c2) * (1 - suave(h, 165, 185)) * suave(C, .006, .025)
    dh = (verde - folha) * (mata - h) * .92 + folha * (74 - h) + amarelo * (66 - h) * .85 + azul * (v["ceu"] - h) * .85
    C = C * (1 - (verde - folha) * (1 - v["croma_mata"] * (.62 + .95 * planta)) - azul * (1 - v["croma_ceu"]) * suave(C, .05, .11) + azul * .55 * (1 - suave(C, .04, .09)) + quente * (v["quente"] - 1))
    L = L - azul * .05 * suave(L, .35, .75)
    h = h + dh
    a, b = C * np.cos(np.radians(h)), C * np.sin(np.radians(h))

    fraco = (1 - suave(C, .03, .10)) * (1 - quente) * (1 - folha) * (1 - azul) * (1 - areia) * (1 - vivo)
    a, b = a * (1 - .55 * fraco), b * (1 - .55 * fraco)          # tira o bege antes do banho
    banho = (1 - .85 * np.maximum(quente, folha)) * (1 - .55 * azul) * (1 - .62 * areia) * (1 - .85 * vivo) * suave(L, .02, .22) * (1 - .35 * suave(L, .75, .95))
    a, b = a + v["banho"][0] * banho, b + v["banho"][1] * banho

    # chão alaranjado (areia, terra, pedra clara): laranja queimado, um pouco mais escuro
    terra = chao * suave(h0, 20, 42) * (1 - suave(h0, 98 - 10 * planta, 118 - 13 * planta)) * suave(C0, .006, .022) * suave(L0, .30, .55) * (1 - suave(C0, .06, .12))   # o que já é laranja não satura mais
    a = a + .066 * terra
    b = b + .084 * terra
    L = L - .065 * terra

    x = (np.stack([L, a, b], -1) @ np.linalg.inv(M2).T) ** 3 @ np.linalg.inv(M1).T
    return np.clip(gam(np.maximum(x, 0)), 0, 1)


if __name__ == "__main__":
    p = argparse.ArgumentParser()
    p.add_argument("saida")
    p.add_argument("--expo", type=float, default=-.7, help="exposição em stops, antes da cor")
    p.add_argument("--versao", choices=list(VERSOES), default="petroleo")
    p.add_argument("--chao", type=float, default=0.0, help="0 a 1 (forte): puxa areia, terra e pedra clara para o laranja queimado")
    p.add_argument("--planta", type=float, default=0.0, help="0 = mata azul-esverdeada, 1 = verde de planta")
    p.add_argument("--forca", type=float, default=1.0, help="0 = original, 1 = efeito inteiro")
    p.add_argument("--tamanho", type=int, default=65)
    o = p.parse_args()
    g = np.linspace(0, 1, o.tamanho)
    B, G, R = np.meshgrid(g, g, g, indexing="ij")
    rgb = np.stack([R, G, B], -1).reshape(-1, 3)
    out = rgb + (aplica(rgb, o.expo, VERSOES[o.versao], o.chao, o.planta) - rgb) * o.forca
    with open(o.saida, "w") as f:
        f.write(f'TITLE "outono petroleo"\nLUT_3D_SIZE {o.tamanho}\n')
        np.savetxt(f, out, fmt="%.6f")
