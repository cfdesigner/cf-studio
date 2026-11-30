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
        est = None
        if p.get("estilos"):
            est = []
            for i, e in enumerate(p["estilos"]):
                est.append({"t": e["titulo"], "d": e.get("descricao", ""), "v": [{"r": r, "h": render(tx), "p": tx} for r, tx in e["versoes"]]})
            dados[p["id"] + "__estilos"] = est
        dados[p["id"]] = {"t": p["titulo"], "q": p["quando"], "p": p["texto"], "h": render(p["texto"]),
                          "tr": render(p["traducao"]) if p.get("traducao") else "", "trt": p.get("traducao",""),
                          "d": p.get("dica",""), "tags": p["ferramentas"], "est": bool(est)}
        classe = "vertical" if p["id"] == "ficha-2x2" else ""
        if p.get("estilos"):
            figura = f'<div class="tile"><img alt="" src="{src}"><b>{len(p["estilos"])}</b><span>ESTILOS<br>ARTÍSTICOS</span></div>'
        else:
            figura = f'<img loading="lazy" alt="{html.escape(p["titulo"])}" src="{src}">'
        cards.append(f'''<article class="card {classe}" id="{p["id"]}-card"><button class="abrir" data-id="{p["id"]}" aria-label="Ver prompt: {html.escape(p["titulo"])}"><div class="foto">{figura}</div></button>
<div class="info"><h3>{html.escape(p["titulo"])}</h3><p>{html.escape(p["quando"])}</p>
<div class="linha"><button class="ver" data-id="{p["id"]}">{"Ver estilos" if p.get("estilos") else "Ver prompt"}</button>{"" if p.get("estilos") else f'<button class="copiar" data-id="{p["id"]}">Copiar</button>'}</div></div></article>''')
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
.tema{{font:600 12px var(--head);background:color-mix(in srgb,var(--void) 65%,transparent);backdrop-filter:blur(6px);color:var(--muted);border:1px solid var(--line-strong);border-radius:999px;padding:7px 14px;cursor:pointer}}
.heroFull{{position:relative;width:100vw;margin-left:calc(50% - 50vw);overflow:hidden;isolation:isolate;min-height:min(78vh,640px);display:flex}}
.heroFull>.wrap{{position:relative;width:100%;padding-inline:16px;display:flex;flex-direction:column}}
.bg{{position:absolute;inset:0;z-index:-1;background:var(--void)}}
.bg{{--fx:36%;--fy:33%;--cx:50%;--cy:50%;--alt:100%}}
.bg img{{position:absolute;left:var(--cx);top:0;height:var(--alt);width:auto;max-width:none;transform:translateX(calc(-1 * var(--fx)));display:block;-webkit-mask-image:linear-gradient(90deg,transparent 0,#000 16%,#000 84%,transparent 100%),linear-gradient(180deg,#000 0,#000 78%,transparent 100%);-webkit-mask-composite:source-in;mask-image:linear-gradient(90deg,transparent 0,#000 16%,#000 84%,transparent 100%),linear-gradient(180deg,#000 0,#000 78%,transparent 100%);mask-composite:intersect}}
.bg::after{{content:"";position:absolute;inset:0;background:linear-gradient(90deg,var(--void) 0,var(--void) 26%,color-mix(in srgb,var(--void) 55%,transparent) 48%,transparent 74%),linear-gradient(0deg,var(--void) 0,transparent 30%)}}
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
.dg h3{{font-size:20px;padding-right:76px}} .dg .q{{color:var(--muted);font-size:14px;margin:0}}
.tags{{display:flex;gap:6px;flex-wrap:wrap}} .tag{{font:600 11px var(--head);color:#7cbccb;border:1px solid var(--line-strong);border-radius:999px;padding:3px 10px}}
:root[data-theme="light"] .tag{{color:#0f4c5c}}
pre{{margin:0;background:var(--void);border:1px solid var(--line);border-radius:10px;padding:14px;font:12.5px/1.65 var(--mono);white-space:pre-wrap;word-break:break-word;max-height:46vh;overflow:auto}}
.campo{{color:var(--amber-text);background:var(--amber-soft);border-radius:4px;padding:0 3px}}
.dica{{font-size:13px;color:var(--muted);border-left:2px solid var(--amber);padding-left:12px;margin:0}}
details summary{{cursor:pointer;font:600 13px var(--head);color:var(--amber-text)}} details pre{{margin-top:8px}}
.fechar{{position:absolute;top:10px;right:10px;font:600 12px var(--head);background:var(--void);color:var(--ink);border:1px solid var(--line-strong);border-radius:999px;padding:6px 12px;cursor:pointer;z-index:2}}
.tile{{width:100%;height:100%;min-height:200px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;background:radial-gradient(circle at 30% 20%,#2a2112,#0b0c0e 70%);text-align:center}}
.tile{{position:relative;overflow:hidden}}
.tile::after{{content:"";position:absolute;inset:0;background:radial-gradient(ellipse at center,rgba(0,0,0,.6) 0,rgba(0,0,0,.25) 60%,transparent 90%);z-index:1}}
.tile>img,.dg .im .tile>img{{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;z-index:0;filter:brightness(.85)}}
.tile b,.tile span{{position:relative;z-index:2}}
.tile b{{font:400 clamp(90px,14vw,130px)/.9 var(--display);color:var(--amber)}} .tile span{{font:600 12px/1.5 var(--head);letter-spacing:.24em;color:#eef2f5;opacity:.85}}
#d-est{{display:flex;flex-direction:column;gap:8px;max-height:56vh;overflow:auto}}
.estilo{{background:var(--void);border:1px solid var(--line);border-radius:10px;padding:0 14px}} .estilo[open]{{border-color:var(--line-strong);padding-bottom:14px}}
.estilo summary{{cursor:pointer;font:600 13.5px var(--head);padding:11px 0;display:flex;gap:12px;align-items:baseline}} .estilo summary .n{{font:400 20px/1 var(--display);color:var(--amber)}}
.estilo .desc{{margin:0 0 8px;font-size:13px;color:var(--muted)}}
.versao{{margin-top:10px;display:flex;flex-direction:column;gap:6px;align-items:flex-start}} .versao pre{{width:100%;max-height:200px}}
.cpe{{font:600 12.5px var(--head);border-radius:999px;padding:7px 16px;cursor:pointer;border:1px solid var(--amber);background:none;color:var(--amber-text)}} .cpe.ok{{background:var(--amber-soft)}}
footer{{margin-top:64px;padding-top:22px;border-top:1px solid var(--line);color:var(--muted);font-size:13px;display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap}}
@media(max-width:820px){{.bg{{--alt:85%}} .bg::after{{background:linear-gradient(0deg,var(--void) 0,color-mix(in srgb,var(--void) 80%,transparent) 42%,transparent 72%)}} .heroFull{{min-height:600px}} .hero{{align-items:flex-end;padding:40px 0 48px}} .dg{{grid-template-columns:1fr}} .barra nav{{flex-wrap:nowrap;overflow-x:auto}} .barra a{{white-space:nowrap}} .barra{{position:static}} html{{scroll-padding-top:12px}}}}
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
<dialog id="dlg"><button class="fechar" id="fechar" type="button">Fechar</button><div class="dg"><div class="im"><img id="d-img" alt=""><div class="tile" id="d-tile" style="display:none"></div></div><div class="tx"><h3 id="d-t"></h3><p class="q" id="d-q"></p><div class="tags" id="d-tags"></div><pre id="d-p"></pre><div id="d-est"></div><p class="dica" id="d-d"></p><div class="linha"><button class="ver" id="d-copiar" type="button">Copiar prompt</button></div><details id="d-trw"><summary>Tradução em português</summary><pre id="d-tr"></pre></details></div></div></dialog>
<script type="application/json" id="dados">{J}</script>
<script>
(function(){{
var D=JSON.parse(document.getElementById('dados').textContent),atual=null,dlg=document.getElementById('dlg');
function copiar(t){{if(navigator.clipboard&&window.isSecureContext)return navigator.clipboard.writeText(t);return new Promise(function(ok,er){{var a=document.createElement('textarea');a.value=t;a.style.cssText='position:fixed;opacity:0';document.body.appendChild(a);a.select();try{{document.execCommand('copy')?ok():er()}}catch(e){{er()}}a.remove()}})}}
function flash(b,txt){{var r=b.textContent;b.textContent=txt;b.classList.add('ok');setTimeout(function(){{b.textContent=r;b.classList.remove('ok')}},1500)}}
function abrir(id){{var d=D[id];atual=id;
 var im=document.querySelector('.abrir[data-id="'+id+'"] .foto>img'),tl=document.querySelector('.abrir[data-id="'+id+'"] .tile'),di=document.getElementById('d-img'),dt=document.getElementById('d-tile');
 di.style.display=im?'':'none';if(im)di.src=im.src;dt.style.display=im?'none':'flex';dt.innerHTML=tl?tl.innerHTML:'';
 var es=D[id+'__estilos'],box=document.getElementById('d-est');box.innerHTML='';
 document.getElementById('d-p').style.display=es?'none':'';document.getElementById('d-copiar').style.display=es?'none':'';
 if(es){{es.forEach(function(e,i){{var x=document.createElement('details');x.className='estilo';
   var sm=document.createElement('summary');sm.innerHTML='<span class="n">'+('0'+(i+1)).slice(-2)+'</span>';sm.appendChild(document.createTextNode(e.t));x.appendChild(sm);
   if(e.d){{var pd=document.createElement('p');pd.className='desc';pd.textContent=e.d;x.appendChild(pd)}}
   e.v.forEach(function(v,j){{var w=document.createElement('div');w.className='versao';var r=document.createElement('span');r.className='eyebrow';r.textContent=v.r;var pr=document.createElement('pre');pr.innerHTML=v.h;var b=document.createElement('button');b.type='button';b.className='cpe';b.textContent='Copiar';b.dataset.i=i;b.dataset.j=j;w.appendChild(r);w.appendChild(pr);w.appendChild(b);x.appendChild(w)}});
   box.appendChild(x)}})}}document.getElementById('d-t').textContent=d.t;document.getElementById('d-q').textContent=d.q;
 document.getElementById('d-tags').innerHTML=d.tags.map(function(t){{var s=document.createElement('span');s.className='tag';s.textContent=t;return s.outerHTML}}).join('');
 document.getElementById('d-p').innerHTML=d.h;
 var dc=document.getElementById('d-d');dc.textContent=d.d;dc.style.display=d.d?'':'none';
 var w=document.getElementById('d-trw');w.style.display=d.tr?'':'none';w.open=false;document.getElementById('d-tr').innerHTML=d.tr;
 if(dlg.showModal)dlg.showModal();else dlg.setAttribute('open','')}}
document.addEventListener('click',function(e){{
 var ce=e.target.closest('.cpe');if(ce){{copiar(D[atual+'__estilos'][ce.dataset.i].v[ce.dataset.j].p).then(function(){{flash(ce,'Copiado')}});return}}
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
