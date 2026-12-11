#!/usr/bin/env python3
"""Gera levantamento-ruaria.html: formulário de arquivo único (fontes e logo embutidos) para a equipe da Ruaria preencher.
Uso: python3 gerar-levantamento.py"""
import base64, pathlib
aqui = pathlib.Path(__file__).parent
b64 = lambda p: base64.b64encode((aqui / p).read_bytes()).decode()
fontes = f"""
@font-face{{font-family:'Anton';font-weight:400;src:url(data:font/woff2;base64,{b64('fonts/anton-400.woff2')}) format('woff2')}}
@font-face{{font-family:'Lexend';font-weight:400 600;src:url(data:font/woff2;base64,{b64('fonts/lexend-500.woff2')}) format('woff2')}}
@font-face{{font-family:'Outfit';font-weight:300 700;src:url(data:font/woff2;base64,{b64('fonts/outfit-400.woff2')}) format('woff2')}}
"""
logo = "data:image/png;base64," + b64("../assets/logos/logo-fundo-escuro.png")
html = (aqui / "levantamento.template.html").read_text()
from PIL import Image
import io
_im = Image.open(aqui / "../assets/referencias/skates-fila.jpg"); _im.thumbnail((1500, 1500)); _b = io.BytesIO(); _im.save(_b, "JPEG", quality=76, optimize=True)
foto = "data:image/jpeg;base64," + base64.b64encode(_b.getvalue()).decode()
html = html.replace("{{FOTO}}", foto).replace("/*FONTES*/", fontes).replace("{{LOGO}}", logo)
(aqui / "levantamento-ruaria.html").write_text(html)
print("ok", len(html) // 1024, "KB")
