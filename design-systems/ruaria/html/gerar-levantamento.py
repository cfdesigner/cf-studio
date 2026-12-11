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
html = html.replace("/*FONTES*/", fontes).replace("{{LOGO}}", logo)
(aqui / "levantamento-ruaria.html").write_text(html)
print("ok", len(html) // 1024, "KB")
