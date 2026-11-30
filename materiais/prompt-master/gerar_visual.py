#!/usr/bin/env python3
"""Gera prompt-master-visual.html (arquivo único, imagens embutidas) a partir de prompts.py e imagens/*.webp.
Uso: python3 gerar_visual.py"""
import base64, html, json, re, pathlib
from prompts import SECOES

AQUI = pathlib.Path(__file__).parent
LOGO = AQUI.parent.parent / "design-systems/cfdesigner/assets/logos/cfdesigner-horizontal-white.png"
logo64 = base64.b64encode(LOGO.read_bytes()).decode()
CAMPO = re.compile(r"(\[[^\]\n]+\]|\{[^}\n]+\})")
NEG = re.compile(r"\*\*(.+?)\*\*")

def render(t):
    out = []
    for p in CAMPO.split(t):
        h = NEG.sub(r"<strong>\1</strong>", html.escape(p))
        out.append(f'<span class="campo">{h}</span>' if CAMPO.fullmatch(p) else h)
    return "".join(out)

def img(id_):
    f = AQUI / "imagens" / f"{id_}.webp"
    return "data:image/webp;base64," + base64.b64encode(f.read_bytes()).decode() if f.exists() else ""

dados, nav, secoes, mosaico = {}, [], [], []
total = 0
for s in SECOES:
    nav.append(f'<a href="#{s["id"]}">{s["numero"]} {html.escape(s["titulo"])}</a>')
    cards = []
    for p in s["prompts"]:
        total += 1
        src = img(p["id"])
        if p["id"] in ("foto-pessoas","banco-emocao","folha-personagem-4-paineis","retexture","mudanca-estilo","personagem-fala") and src: mosaico.append(src)
        dados[p["id"]] = {"t": p["titulo"], "q": p["quando"], "p": p["texto"], "h": render(p["texto"]),
                          "tr": render(p["traducao"]) if p.get("traducao") else "", "trt": p.get("traducao",""),
                          "d": p.get("dica",""), "tags": p["ferramentas"]}
        classe = "vertical" if p["id"] == "ficha-2x2" else ""
        figura = f'<img loading="lazy" alt="{html.escape(p["titulo"])}" src="{src}">' if src else '<div class="sem"></div>'
        cards.append(f'''<article class="card {classe}" id="{p["id"]}-card"><button class="abrir" data-id="{p["id"]}" aria-label="Ver prompt: {html.escape(p["titulo"])}"><div class="foto">{figura}</div></button>
<div class="info"><h3>{html.escape(p["titulo"])}</h3><p>{html.escape(p["quando"])}</p>
<div class="linha"><button class="ver" data-id="{p["id"]}">Ver prompt</button><button class="copiar" data-id="{p["id"]}">Copiar</button></div></div></article>''')
    secoes.append(f'''<section id="{s["id"]}"><div class="topo-sec"><span class="num">{s["numero"]}</span><div><h2>{html.escape(s["titulo"])}</h2><p>{html.escape(s["resumo"])}</p></div></div><div class="grade">{"".join(cards)}</div></section>''')

hero_img = img("foto-pessoas")
J = json.dumps(dados, ensure_ascii=False).replace("</", "<\\/")

HTML = f'''<!doctype html>
<html lang="pt-BR" data-theme="dark"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Prompt Master Visual</title>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Lato:wght@400;700&family=Montserrat:wght@500;600;700&family=IBM+Plex+Mono:wght@400;500&display=swap">
<style>
:root{{--void:#0b0c0e;--surface:#16181c;--line:#2e3238;--line-strong:#5b626c;--ink:#eef2f5;--muted:#9aa3ad;--amber:#d9a441;--amber-text:#e2b45a;--amber-soft:#2a2112;--on-amber:#0b0c0e;--logo:none;
--display:"Bebas Neue",Oswald,Impact,sans-serif;--head:"Montserrat","Segoe UI",system-ui,sans-serif;--body:"Lato","Open Sans",system-ui,sans-serif;--mono:"IBM Plex Mono",ui-monospace,Menlo,monospace;color-scheme:dark}}
:root[data-theme="light"]{{--void:#f3f4f5;--surface:#fff;--line:#d6dade;--line-strong:#7d858e;--ink:#0b0c0e;--muted:#545c66;--amber-text:#855d12;--amber-soft:#f6ead0;--logo:invert(1);color-scheme:light}}
*{{box-sizing:border-box}} html{{scroll-behavior:smooth;scroll-padding-top:68px}}
body{{overflow-x:clip;margin:0;background:var(--void);color:var(--ink);font:16px/1.55 var(--body);padding:0 max(16px,env(safe-area-inset-right,0px)) 72px max(16px,env(safe-area-inset-left,0px))}}
.wrap{{max-width:1180px;margin:0 auto}}
h1,h2,h3{{font-family:var(--head);margin:0;text-wrap:balance}}
.eyebrow{{font:600 12px var(--head);letter-spacing:.14em;text-transform:uppercase;color:var(--amber-text)}}
.top{{display:flex;justify-content:space-between;align-items:center;padding-top:22px}}
.top img{{height:28px;filter:var(--logo)}}
.tema{{font:600 12px var(--head);background:none;color:var(--muted);border:1px solid var(--line-strong);border-radius:999px;padding:7px 14px;cursor:pointer}}
.heroFull{{position:relative;width:100vw;margin-left:calc(50% - 50vw);overflow:hidden;isolation:isolate;min-height:min(78vh,640px);display:flex}}
.heroFull>.wrap{{position:relative;width:100%;padding-inline:16px;display:flex;flex-direction:column}}
.bg{{position:absolute;inset:0;z-index:-1;background:var(--void)}}
.bg{{--fx:36%;--fy:33%;--cx:50%;--cy:50%;--alt:100%}}
.bg img{{position:absolute;left:var(--cx);top:var(--cy);height:var(--alt);width:auto;max-width:none;transform:translate(calc(-1 * var(--fx)),calc(-1 * var(--fy)));display:block;-webkit-mask-image:linear-gradient(90deg,transparent 0,#000 16%,#000 84%,transparent 100%),linear-gradient(180deg,transparent 0,#000 14%,#000 78%,transparent 100%);-webkit-mask-composite:source-in;mask-image:linear-gradient(90deg,transparent 0,#000 16%,#000 84%,transparent 100%),linear-gradient(180deg,transparent 0,#000 14%,#000 78%,transparent 100%);mask-composite:intersect}}
.bg::after{{content:"";position:absolute;inset:0;background:linear-gradient(90deg,var(--void) 0,var(--void) 26%,color-mix(in srgb,var(--void) 55%,transparent) 48%,transparent 74%),linear-gradient(0deg,var(--void) 0,transparent 30%),linear-gradient(180deg,color-mix(in srgb,var(--void) 70%,transparent),transparent 22%)}}
.hero{{flex:1;display:flex;align-items:center;padding:40px 0 96px}}
h1{{font-family:var(--display);font-weight:400;font-size:clamp(64px,12vw,132px);line-height:.88;margin-top:12px}} h1 em{{font-style:normal;color:var(--amber)}}
.hero p{{color:var(--ink);opacity:.82;max-width:40ch;margin:18px 0 0}}
.legenda-foto{{display:inline-block;margin-top:22px;font:600 11px var(--head);letter-spacing:.06em;color:var(--muted);border:1px solid var(--line-strong);border-radius:999px;padding:5px 12px;text-decoration:none}}
.legenda-foto:hover{{color:var(--amber-text);border-color:var(--amber)}}
.barra{{position:sticky;top:0;z-index:5;background:color-mix(in srgb,var(--void) 92%,transparent);backdrop-filter:blur(8px);border-block:1px solid var(--line);margin:0 -16px;padding:10px 16px}}
.barra nav{{max-width:1180px;margin:0 auto;display:flex;gap:6px;flex-wrap:wrap}}
.barra a{{font:600 12px var(--head);color:var(--muted);text-decoration:none;border:1px solid var(--line);border-radius:999px;padding:6px 12px}} .barra a:hover{{color:var(--amber-text);border-color:var(--amber)}}
section{{margin-top:56px}}
.topo-sec{{display:flex;gap:16px;align-items:flex-start;margin-bottom:18px}}
.num{{font:400 60px/.85 var(--display);color:var(--amber)}}
h2{{font-size:clamp(22px,3.4vw,30px);line-height:1.1}} .topo-sec p{{margin:6px 0 0;color:var(--muted);max-width:56ch}}
.grade{{display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:16px}}
.card{{background:var(--surface);border:1px solid var(--line);border-radius:14px;overflow:hidden;display:flex;flex-direction:column}}
.abrir{{all:unset;display:block;cursor:zoom-in}} .abrir:focus-visible,.ver:focus-visible,.copiar:focus-visible,.tema:focus-visible,.fechar:focus-visible{{outline:2px solid var(--amber);outline-offset:2px}}
.foto{{aspect-ratio:1280/714;background:#050506;overflow:hidden}}
.foto img{{width:100%;height:100%;object-fit:cover;display:block;transition:transform .5s}} .card:hover .foto img{{transform:scale(1.04)}}
.vertical .foto img{{object-fit:contain}}
.info{{padding:14px 16px 16px;display:flex;flex-direction:column;gap:6px;flex:1}}
h3{{font-size:16px;line-height:1.2}} .info p{{margin:0;font-size:13.5px;color:var(--muted);flex:1}}
.linha{{display:flex;gap:8px;margin-top:8px}}
.ver,.copiar{{font:600 12.5px var(--head);border-radius:999px;padding:8px 16px;cursor:pointer;border:1px solid var(--amber)}}
.ver{{background:var(--amber);color:var(--on-amber)}} .copiar{{background:none;color:var(--amber-text)}} .copiar.ok{{background:var(--amber-soft)}}
dialog{{border:1px solid var(--line-strong);background:var(--surface);color:var(--ink);border-radius:16px;padding:0;width:min(1100px,94vw);max-height:92vh;overflow:auto}}
dialog::backdrop{{background:rgba(0,0,0,.72)}}
.dg{{display:grid;grid-template-columns:1.1fr 1fr}}
.dg .im{{background:#050506;display:flex;align-items:center}} .dg .im img{{width:100%;display:block}}
.dg .tx{{padding:22px;display:flex;flex-direction:column;gap:10px;min-width:0}}
.dg h3{{font-size:20px}} .dg .q{{color:var(--muted);font-size:14px;margin:0}}
.tags{{display:flex;gap:6px;flex-wrap:wrap}} .tag{{font:600 11px var(--head);color:#7cbccb;border:1px solid var(--line-strong);border-radius:999px;padding:3px 10px}}
:root[data-theme="light"] .tag{{color:#0f4c5c}}
pre{{margin:0;background:var(--void);border:1px solid var(--line);border-radius:10px;padding:14px;font:12.5px/1.65 var(--mono);white-space:pre-wrap;word-break:break-word;max-height:46vh;overflow:auto}}
.campo{{color:var(--amber-text);background:var(--amber-soft);border-radius:4px;padding:0 3px}}
.dica{{font-size:13px;color:var(--muted);border-left:2px solid var(--amber);padding-left:12px;margin:0}}
details summary{{cursor:pointer;font:600 13px var(--head);color:var(--amber-text)}} details pre{{margin-top:8px}}
.fechar{{position:absolute;top:10px;right:10px;font:600 12px var(--head);background:var(--void);color:var(--ink);border:1px solid var(--line-strong);border-radius:999px;padding:6px 12px;cursor:pointer;z-index:2}}
footer{{margin-top:64px;padding-top:22px;border-top:1px solid var(--line);color:var(--muted);font-size:13px;display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap}}
@media(max-width:820px){{.bg{{--cy:30%;--alt:78%}} .bg::after{{background:linear-gradient(0deg,var(--void) 0,color-mix(in srgb,var(--void) 80%,transparent) 42%,transparent 72%)}} .heroFull{{min-height:600px}} .hero{{align-items:flex-end;padding:40px 0 48px}} .dg{{grid-template-columns:1fr}} .barra nav{{flex-wrap:nowrap;overflow-x:auto}} .barra a{{white-space:nowrap}} .barra{{position:static}} html{{scroll-padding-top:12px}}}}
@media(min-width:1213px){{.heroFull>.wrap{{padding-inline:0}}}}
@media(prefers-reduced-motion:reduce){{.foto img{{transition:none}} html{{scroll-behavior:auto}}}}
</style></head><body>
<header class="heroFull"><div class="bg"><img alt="Mamute da era do gelo congelado em uma caverna de gelo" src="{hero_img}"></div>
<div class="wrap"><div class="top"><img alt="CF Designer" src="data:image/png;base64,{logo64}"><button class="tema" id="tema" type="button">Tema claro</button></div>
<div class="hero"><div><span class="eyebrow">CF Designer · Versão visual</span><h1>PROMPT<br><em>MASTER</em></h1>
<p>{total} prompts de IA, cada um com uma imagem de exemplo para você ver o que ele faz. Clique na imagem para ver o prompt e copiar.</p>
<a class="legenda-foto" href="#foto-pessoas-card">Foto: prompt de foto realista</a></div></div></div></header>
<div class="barra"><nav>{"".join(nav)}</nav></div>
<div class="wrap">{"".join(secoes)}
<footer><span>CF Designer · Prompt Master</span><span>Imagens de exemplo geradas por IA</span></footer></div>
<dialog id="dlg"><button class="fechar" id="fechar" type="button">Fechar</button><div class="dg"><div class="im"><img id="d-img" alt=""></div><div class="tx"><h3 id="d-t"></h3><p class="q" id="d-q"></p><div class="tags" id="d-tags"></div><pre id="d-p"></pre><p class="dica" id="d-d"></p><div class="linha"><button class="ver" id="d-copiar" type="button">Copiar prompt</button></div><details id="d-trw"><summary>Tradução em português</summary><pre id="d-tr"></pre></details></div></div></dialog>
<script type="application/json" id="dados">{J}</script>
<script>
(function(){{
var D=JSON.parse(document.getElementById('dados').textContent),atual=null,dlg=document.getElementById('dlg');
function copiar(t){{if(navigator.clipboard&&window.isSecureContext)return navigator.clipboard.writeText(t);return new Promise(function(ok,er){{var a=document.createElement('textarea');a.value=t;a.style.cssText='position:fixed;opacity:0';document.body.appendChild(a);a.select();try{{document.execCommand('copy')?ok():er()}}catch(e){{er()}}a.remove()}})}}
function flash(b,txt){{var r=b.textContent;b.textContent=txt;b.classList.add('ok');setTimeout(function(){{b.textContent=r;b.classList.remove('ok')}},1500)}}
function abrir(id){{var d=D[id];atual=id;
 document.getElementById('d-img').src=document.querySelector('.abrir[data-id="'+id+'"] img').src;document.getElementById('d-t').textContent=d.t;document.getElementById('d-q').textContent=d.q;
 document.getElementById('d-tags').innerHTML=d.tags.map(function(t){{var s=document.createElement('span');s.className='tag';s.textContent=t;return s.outerHTML}}).join('');
 document.getElementById('d-p').innerHTML=d.h;
 var dc=document.getElementById('d-d');dc.textContent=d.d;dc.style.display=d.d?'':'none';
 var w=document.getElementById('d-trw');w.style.display=d.tr?'':'none';w.open=false;document.getElementById('d-tr').innerHTML=d.tr;
 if(dlg.showModal)dlg.showModal();else dlg.setAttribute('open','')}}
document.addEventListener('click',function(e){{
 var b=e.target.closest('.abrir,.ver,.copiar');
 if(b&&b.dataset.id){{ if(b.classList.contains('copiar'))copiar(D[b.dataset.id].p).then(function(){{flash(b,'Copiado')}}); else abrir(b.dataset.id); return}}
 if(e.target===dlg)dlg.close()}});
document.getElementById('d-copiar').addEventListener('click',function(){{var b=this;copiar(D[atual].p).then(function(){{flash(b,'Copiado')}})}});
document.getElementById('fechar').addEventListener('click',function(){{dlg.close()}});
var root=document.documentElement,bt=document.getElementById('tema');
try{{var s=localStorage.getItem('pm-tema');if(s)root.dataset.theme=s}}catch(e){{}}
function rot(){{bt.textContent=root.dataset.theme==='dark'?'Tema claro':'Tema escuro'}}
bt.addEventListener('click',function(){{root.dataset.theme=root.dataset.theme==='dark'?'light':'dark';try{{localStorage.setItem('pm-tema',root.dataset.theme)}}catch(e){{}}rot()}});rot();
}})();
</script></body></html>'''
out = AQUI / "prompt-master-visual.html"
out.write_text(HTML, encoding="utf-8")
print("prompt-master-visual.html:", total, "prompts,", len(HTML)//1024, "KB")
