#!/usr/bin/env python3
"""Gera prompt-master.html (arquivo único, pronto para enviar) a partir de prompts.py.
Uso: python3 gerar.py"""
import base64, html, json, re, pathlib
from prompts import SECOES, BLOCOS_FIXOS

AQUI = pathlib.Path(__file__).parent
LOGO = AQUI.parent.parent / "design-systems/cfdesigner/assets/logos/cfdesigner-horizontal-white.png"
logo64 = base64.b64encode(LOGO.read_bytes()).decode()

CAMPO = re.compile(r"(\[[^\]\n]+\]|\{[^}\n]+\})")
NEG = re.compile(r"\*\*(.+?)\*\*")

def render(texto):
    partes = []
    for pedaco in CAMPO.split(texto):
        h = html.escape(pedaco)
        h = NEG.sub(r"<strong>\1</strong>", h)
        partes.append(f'<span class="campo">{h}</span>' if CAMPO.fullmatch(pedaco) else h)
    return "".join(partes)

textos = {}
nav, secoes_html = [], []
total = 0
for s in SECOES:
    nav.append(f'<a href="#{s["id"]}">{s["numero"]} {html.escape(s["titulo"])}</a>')
    cards = []
    for p in s["prompts"]:
        total += 1
        textos[p["id"]] = p["texto"]
        tags = "".join(f'<span class="tag">{html.escape(t)}</span>' for t in p["ferramentas"])
        trad = ""
        if p.get("traducao"):
            textos[p["id"] + "-pt"] = p["traducao"]
            trad = f'''<details class="trad"><summary>Tradução em português</summary>
<pre>{render(p["traducao"])}</pre>
<button class="copiar" data-id="{p["id"]}-pt">Copiar tradução</button></details>'''
        dica = f'<p class="dica"><b>Dica</b> {html.escape(p["dica"])}</p>' if p.get("dica") else ""
        corpo = f'<pre>{render(p["texto"])}</pre>'
        acoes = f'<div class="acoes"><button class="copiar" data-id="{p["id"]}">Copiar prompt</button></div>'
        extra_busca = ""
        if p.get("estilos"):
            itens = []
            for i, e in enumerate(p["estilos"]):
                vs = []
                for j, (rot, tx) in enumerate(e["versoes"]):
                    textos[f'{p["id"]}-{i}-{j}'] = tx
                    extra_busca += " " + e["titulo"] + " " + tx
                    vs.append(f'<div class="versao"><span class="eyebrow">{html.escape(rot)}</span><pre>{render(tx)}</pre><button class="copiar" data-id="{p["id"]}-{i}-{j}">Copiar</button></div>')
                desc = f'<p class="desc">{html.escape(e["descricao"])}</p>' if e.get("descricao") else ""
                itens.append(f'<details class="estilo"><summary><span class="n">{i+1:02d}</span>{html.escape(e["titulo"])}</summary>{desc}{"".join(vs)}</details>')
            corpo = f'<div class="estilos">{"".join(itens)}</div>'
            acoes = ""
        busca = html.escape((p["titulo"] + " " + p["quando"] + " " + p["texto"] + extra_busca).lower(), quote=True)
        cards.append(f'''<article class="card" id="{p["id"]}" data-busca="{busca}">
<header><h3>{html.escape(p["titulo"])}</h3><div class="tags">{tags}</div></header>
<p class="quando">{html.escape(p["quando"])}</p>
{corpo}
{dica}
{acoes}
{trad}
</article>''')
    secoes_html.append(f'''<section id="{s["id"]}" class="secao">
<div class="secao-topo"><span class="num">{s["numero"]}</span><div><h2>{html.escape(s["titulo"])}</h2><p>{html.escape(s["resumo"])}</p></div></div>
{"".join(cards)}</section>''')

fixos = []
for i, (nome, txt) in enumerate(BLOCOS_FIXOS):
    textos[f"fixo{i}"] = txt
    fixos.append(f'<div class="fixo"><span class="eyebrow">{html.escape(nome)}</span><p>{html.escape(txt)}</p><button class="copiar mini" data-id="fixo{i}">Copiar</button></div>')

dados = json.dumps(textos, ensure_ascii=False).replace("</", "<\\/")

HTML = f'''<!doctype html>
<html lang="pt-BR" data-theme="dark">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Prompt Master</title>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Lato:wght@400;700&family=Montserrat:wght@500;600;700&family=IBM+Plex+Mono:wght@400;500&display=swap">
<style>
/* Tokens do design system CFDesigner (Cinema escuro; Daylight para imprimir/ler de dia) */
:root{{--void:#0b0c0e;--surface:#16181c;--raised:#202329;--line:#2e3238;--line-strong:#5b626c;--ink:#eef2f5;--muted:#9aa3ad;--amber:#d9a441;--amber-text:#e2b45a;--amber-soft:#2a2112;--on-amber:#0b0c0e;--petrol-text:#7cbccb;--logo-filter:none;
--display:"Bebas Neue",Oswald,Impact,sans-serif;--head:"Montserrat","Segoe UI",system-ui,sans-serif;--body:"Lato","Open Sans",system-ui,sans-serif;--mono:"IBM Plex Mono",ui-monospace,Menlo,monospace;color-scheme:dark}}
:root[data-theme="light"]{{--void:#f3f4f5;--surface:#fff;--raised:#f3f4f5;--line:#d6dade;--line-strong:#7d858e;--ink:#0b0c0e;--muted:#545c66;--amber-text:#855d12;--amber-soft:#f6ead0;--petrol-text:#0f4c5c;--logo-filter:invert(1);color-scheme:light}}
*{{box-sizing:border-box}}
html{{scroll-behavior:smooth;scroll-padding-top:76px}}
body{{margin:0;background:var(--void);color:var(--ink);font:16px/1.6 var(--body);padding:0 max(16px,env(safe-area-inset-right,0px)) 80px max(16px,env(safe-area-inset-left,0px))}}
.wrap{{max-width:980px;margin:0 auto}}
h1,h2,h3{{font-family:var(--head);margin:0;text-wrap:balance}}
.eyebrow{{font:600 12px var(--head);letter-spacing:.14em;text-transform:uppercase;color:var(--amber-text)}}
.topo{{display:flex;justify-content:space-between;align-items:center;padding-top:24px}}
.topo img{{height:30px;width:auto;filter:var(--logo-filter)}}
.tema{{font:600 12px var(--head);background:none;color:var(--muted);border:1px solid var(--line-strong);border-radius:999px;padding:7px 14px;cursor:pointer}}
.tema:hover{{color:var(--ink)}}
.hero{{padding:56px 0 36px;border-bottom:1px solid var(--line)}}
h1{{font-family:var(--display);font-weight:400;font-size:clamp(56px,13vw,132px);line-height:.88;letter-spacing:.01em;margin-top:14px}}
h1 em{{font-style:normal;color:var(--amber)}}
.hero p{{max-width:60ch;color:var(--muted);margin:20px 0 0}}
.passos{{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:12px;margin-top:28px;padding:0;list-style:none;counter-reset:p}}
.passos li{{counter-increment:p;background:var(--surface);border:1px solid var(--line);border-radius:12px;padding:16px 16px 16px 54px;position:relative;font-size:14px;color:var(--muted)}}
.passos li::before{{content:counter(p);position:absolute;left:16px;top:12px;font:400 32px/1 var(--display);color:var(--amber)}}
.passos b{{color:var(--ink);display:block;font:600 14px var(--head)}}
.barra{{position:sticky;top:0;z-index:5;background:color-mix(in srgb,var(--void) 92%,transparent);backdrop-filter:blur(8px);border-bottom:1px solid var(--line);padding:12px 0;margin:0 calc(-1 * max(16px,env(safe-area-inset-left,0px)))}}
.barra .in{{max-width:1012px;margin:0 auto;padding:0 16px;display:flex;gap:10px;flex-wrap:wrap;align-items:center}}
.barra nav{{display:flex;gap:6px;flex-wrap:wrap}}
.barra nav a{{font:600 12px var(--head);color:var(--muted);text-decoration:none;border:1px solid var(--line);border-radius:999px;padding:6px 12px}}
.barra nav a:hover{{color:var(--amber-text);border-color:var(--amber)}}
.barra input{{margin-left:auto;min-width:180px;flex:1 1 180px;max-width:280px;background:var(--surface);border:1px solid var(--line-strong);color:var(--ink);border-radius:999px;padding:8px 14px;font:14px var(--body)}}
.barra input:focus,.copiar:focus-visible,.tema:focus-visible,summary:focus-visible{{outline:2px solid var(--amber);outline-offset:2px}}
.fixos{{margin:36px 0 8px}}
.fixos h2{{font-size:20px}} .fixos>p{{color:var(--muted);margin:4px 0 14px;font-size:14px}}
.grade{{display:grid;grid-template-columns:repeat(auto-fill,minmax(280px,1fr));gap:10px}}
.fixo{{background:var(--surface);border:1px solid var(--line);border-radius:12px;padding:14px;display:flex;flex-direction:column;gap:6px}}
.fixo p{{margin:0;font-size:13px;color:var(--muted);flex:1}}
.secao{{margin-top:56px}}
.secao-topo{{display:flex;gap:18px;align-items:flex-start;margin-bottom:18px}}
.num{{font:400 64px/.85 var(--display);color:var(--amber)}}
h2{{font-size:clamp(22px,3.6vw,30px);font-weight:700;line-height:1.1}}
.secao-topo p{{margin:6px 0 0;color:var(--muted);max-width:56ch}}
.card{{background:var(--surface);border:1px solid var(--line);border-radius:14px;padding:20px;margin-top:14px}}
.card header{{display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap;align-items:flex-start}}
h3{{font-size:17px;font-weight:600;line-height:1.2}}
.tags{{display:flex;gap:6px;flex-wrap:wrap}}
.tag{{font:600 11px var(--head);letter-spacing:.04em;color:var(--petrol-text);border:1px solid var(--line-strong);border-radius:999px;padding:3px 10px}}
.quando{{color:var(--muted);margin:6px 0 14px;font-size:14px}}
pre{{margin:0;background:var(--void);border:1px solid var(--line);border-radius:10px;padding:16px;font:13.5px/1.65 var(--mono);white-space:pre-wrap;word-break:break-word;max-height:420px;overflow:auto}}
.campo{{color:var(--amber-text);background:var(--amber-soft);border-radius:4px;padding:0 3px}}
.dica{{margin:12px 0 0;font-size:13px;color:var(--muted);border-left:2px solid var(--amber);padding-left:12px}}
.dica b{{color:var(--amber-text);font:600 11px var(--head);letter-spacing:.12em;text-transform:uppercase;margin-right:6px}}
.acoes{{margin-top:14px}}
.copiar{{font:600 13px var(--head);background:var(--amber);color:var(--on-amber);border:0;border-radius:999px;padding:9px 18px;cursor:pointer;transition:transform .12s}}
.copiar:hover{{transform:translateY(-1px)}}
.copiar.ok{{background:var(--petrol-text)}}
.copiar.mini{{align-self:flex-start;padding:6px 14px;font-size:12px;background:transparent;color:var(--amber-text);border:1px solid var(--amber)}}
.copiar.mini.ok{{background:var(--petrol-text);color:var(--on-amber);border-color:var(--petrol-text)}}
.trad{{margin-top:14px}} .trad summary{{cursor:pointer;font:600 13px var(--head);color:var(--amber-text)}}
.trad pre{{margin:10px 0}}
.estilos{{display:flex;flex-direction:column;gap:8px}}
.estilo{{background:var(--void);border:1px solid var(--line);border-radius:10px;padding:0 14px}}
.estilo[open]{{border-color:var(--line-strong);padding-bottom:14px}}
.estilo summary{{cursor:pointer;font:600 14px var(--head);padding:12px 0;display:flex;gap:12px;align-items:baseline}}
.estilo summary .n{{font:400 22px/1 var(--display);color:var(--amber)}}
.estilo .desc{{margin:0 0 10px;font-size:13.5px;color:var(--muted)}}
.versao{{margin-top:10px;display:flex;flex-direction:column;gap:6px;align-items:flex-start}} .versao pre{{width:100%;max-height:260px}}
.vazio{{display:none;text-align:center;color:var(--muted);padding:48px 0}}
footer{{margin-top:72px;padding-top:24px;border-top:1px solid var(--line);color:var(--muted);font-size:13px;display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap}}
@media (max-width:700px){{.barra{{position:static}}.barra nav{{flex-wrap:nowrap;overflow-x:auto;width:100%;padding-bottom:4px}}.barra nav a{{white-space:nowrap}}.barra input{{max-width:none;margin-left:0;flex-basis:100%}}html{{scroll-padding-top:12px}}}}
@media print{{.barra,.tema,.copiar{{display:none}} pre{{max-height:none}} body{{background:#fff}}}}
@media (prefers-reduced-motion:reduce){{html{{scroll-behavior:auto}}.copiar{{transition:none}}}}
</style>
</head>
<body>
<div class="wrap">
<div class="topo"><img alt="CF Designer" src="data:image/png;base64,{logo64}"><button class="tema" id="tema" type="button">Tema claro</button></div>
<div class="hero">
<span class="eyebrow">CF Designer · Biblioteca de prompts</span>
<h1>PROMPT<br><em>MASTER</em></h1>
<p>{total} prompts para criar personagens, cenas e vídeos com IA, com olhar de cinema. Todos prontos para copiar.</p>
<ol class="passos">
<li><b>Escolha</b>Use a barra para ir direto a uma seção ou buscar uma palavra.</li>
<li><b>Troque o que está em âmbar</b>Os trechos entre [colchetes] ou {{chaves}} são os campos para você preencher.</li>
<li><b>Copie e cole</b>O botão copia o prompt inteiro. Leve a imagem de referência junto, quando o prompt pedir.</li>
</ol>
</div>
</div>
<div class="barra"><div class="in"><nav>{"".join(nav)}</nav><input id="busca" type="search" placeholder="Buscar prompt" aria-label="Buscar prompt"></div></div>
<div class="wrap">
<div class="fixos">
<h2>Cola rápida: blocos que se repetem</h2>
<p>Aparecem em quase todos os prompts. Cole no fim de qualquer pedido para manter o mesmo look.</p>
<div class="grade">{"".join(fixos)}</div>
</div>
{"".join(secoes_html)}
<p class="vazio" id="vazio">Nenhum prompt com essa palavra.</p>
<footer><span>CF Designer · Prompt Master</span><span>Transformo segundos em histórias cinematográficas</span></footer>
</div>
<script type="application/json" id="dados">{dados}</script>
<script>
(function(){{
var D=JSON.parse(document.getElementById('dados').textContent);
function copiar(t){{
  if(navigator.clipboard&&window.isSecureContext)return navigator.clipboard.writeText(t);
  return new Promise(function(ok,err){{var a=document.createElement('textarea');a.value=t;a.style.position='fixed';a.style.opacity='0';document.body.appendChild(a);a.select();try{{document.execCommand('copy')?ok():err()}}catch(e){{err(e)}}a.remove()}});
}}
document.addEventListener('click',function(e){{
  var b=e.target.closest('.copiar');if(!b)return;
  var rotulo=b.textContent;
  copiar(D[b.dataset.id]).then(function(){{b.textContent='Copiado';b.classList.add('ok')}},function(){{b.textContent='Selecione e copie'}}).then(function(){{setTimeout(function(){{b.textContent=rotulo;b.classList.remove('ok')}},1600)}});
}});
var busca=document.getElementById('busca');
busca.addEventListener('input',function(){{
  var q=busca.value.trim().toLowerCase(),n=0;
  document.querySelectorAll('.card').forEach(function(c){{var v=!q||c.dataset.busca.indexOf(q)>-1;c.style.display=v?'':'none';if(v)n++}});
  document.querySelectorAll('.secao').forEach(function(s){{s.style.display=[].some.call(s.querySelectorAll('.card'),function(c){{return c.style.display!=='none'}})?'':'none'}});
  document.getElementById('vazio').style.display=n?'none':'block';
}});
var root=document.documentElement,bt=document.getElementById('tema');
try{{var s=localStorage.getItem('pm-tema');if(s){{root.dataset.theme=s}}}}catch(e){{}}
function rot(){{bt.textContent=root.dataset.theme==='dark'?'Tema claro':'Tema escuro'}}
bt.addEventListener('click',function(){{root.dataset.theme=root.dataset.theme==='dark'?'light':'dark';try{{localStorage.setItem('pm-tema',root.dataset.theme)}}catch(e){{}}rot()}});
rot();
}})();
</script>
</body>
</html>'''
(AQUI / "prompt-master.html").write_text(HTML, encoding="utf-8")
print("prompt-master.html:", total, "prompts,", len(HTML)//1024, "KB")
