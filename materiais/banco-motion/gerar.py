"""Gera o catálogo visual do banco de motion graphics (10 cenas, preto e creme).

Uso: python3 gerar.py <pasta_com_anim> <pasta_saida> <arquivo_unico.html>
<pasta_com_anim> tem <nome>-preto.webp e <nome>-creme.webp de cada motion
(composições Motion<Nome>Preto/Creme renderizadas com --scale=0.5, depois 360x640 a 15 fps).
"""
import base64, html, json, pathlib, shutil, sys

RAIZ = pathlib.Path(__file__).resolve().parents[2]
FONTES = {
    "Bebas": "bebas-neue/files/bebas-neue-latin-400-normal.woff2",
    "Mont": "montserrat/files/montserrat-latin-500-normal.woff2",
    "MontB": "montserrat/files/montserrat-latin-800-normal.woff2",
    "Pincel": "kaushan-script/files/kaushan-script-latin-400-normal.woff2",
}
LOGO = RAIZ / "design-systems/cfdesigner/assets/logos/cfdesigner-horizontal-white.png"

# (id, título, o que faz, o que mandar, quando usar, duração)
E = [
 ("capitulo", "Capítulo", "O losango se desenha, o número chega com bounce e entra o título", "Número, linha curta e uma palavra", "Abrir um capítulo ou episódio", 4),
 ("frase", "Frase", "Duas linhas sobem, uma palavra gigante bate e a de fecho se escreve", "Duas linhas curtas, uma palavra gigante e uma de fecho", "Frase de impacto", 4),
 ("numero", "Número", "O contador sobe com um anel de marcas acendendo", "O valor, uma palavra e uma linha curta", "Destacar um resultado", 4),
 ("grafico", "Gráfico", "Barras com bounce, linha se desenhando e um selo", "Título, 3 a 6 valores com rótulos e uma linha curta", "Mostrar evolução", 4),
 ("passos", "Passos", "Losangos numerados chegam e a linha avança entre eles", "Título e 2 a 4 passos com complemento", "Explicar um processo", 4),
 ("comparacao", "Comparação", "O antes entra pela esquerda, o depois pela direita e o antes apaga", "Título e dois lados com até 3 itens", "Antes e depois", 4),
 ("prompt", "Prompt", "O texto é digitado, o botão é apertado e a imagem aparece", "Título, duas linhas de texto e uma imagem", "Falar de IA e criação", 4),
 ("ranking", "Ranking", "Os cartões entram do último até o primeiro, que chega maior", "Título e 3 a 5 itens com complemento", "Lista dos melhores", 4),
 ("colagem", "Colagem", "Fotos rasgadas caem no papel, com fitas, etiqueta e profundidade", "Título, 4 fotos ou recortes e uma etiqueta", "Bastidores e portfólio", 4),
 ("assinatura", "Assinatura", "O símbolo chega com bounce, o nome sobe e aparece a frase", "Nada (a frase é opcional)", "Abrir ou fechar um vídeo", 3),
]

def pagina(src):
    """src(chave) -> endereço do arquivo (relativo ou data:)."""
    cards = []
    for n, (i, t, faz, manda, quando, dur) in enumerate(E, 1):
        var = '<div class="var">' + "".join(
            f'<button type="button" data-v="{v}" data-src="{src(i + "-" + v)}" aria-pressed="{"true" if v == "preto" else "false"}">{v.title()}</button>'
            for v in ("preto", "creme")) + "</div>"
        cards.append(f'''<article class="card" id="{i}">
<button type="button" class="tela" aria-label="Ampliar {t}"><img loading="lazy" width="360" height="640" alt="Animação do motion {t}" src="{src(i + "-preto")}"><span class="num">{n:02d}</span></button>
<div class="info"><h2>{t}</h2><span class="selo">{dur} s, sem som</span><p class="faz">{faz}</p>
<dl><dt>Mande</dt><dd>{manda}</dd><dt>Use para</dt><dd>{quando}</dd></dl>{var}
<button type="button" class="cmd" data-cmd="/motion-graphics {i}"><code>/motion-graphics {i}</code><span>copiar</span></button></div></article>''')
    fontes = "".join(f'@font-face{{font-family:"{k}";src:url({src(k)}) format("woff2");font-display:swap}}' for k in FONTES)
    return f'''<!DOCTYPE html>
<html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Banco de Motion CF Designer</title>
<style>{fontes}
:root{{--void:#0b0c0e;--surface:#16181c;--line:#2e3238;--ink:#eef2f5;--muted:#9aa3ad;--amber:#d9a441}}
*{{box-sizing:border-box;margin:0;padding:0}}
body{{background:var(--void);color:var(--ink);font:500 14px/1.35 "Mont",system-ui,sans-serif;background-image:linear-gradient(45deg,transparent 49.6%,rgba(138,106,42,.13) 50%,transparent 50.4%),linear-gradient(-45deg,transparent 49.6%,rgba(138,106,42,.13) 50%,transparent 50.4%);background-size:90px 90px}}
button{{font:inherit;color:inherit;background:none;border:0;cursor:pointer}}
button:focus-visible{{outline:2px solid var(--amber);outline-offset:2px}}
@media (prefers-reduced-motion:reduce){{*{{transition:none!important}}}}</style></head><body>
<style>header,main,footer{{max-width:1180px;margin:0 auto;padding:0 16px}}
header{{padding-top:34px;text-align:center}} header img{{width:190px;height:auto;opacity:.92}}
h1{{font:400 clamp(58px,13vw,118px)/.88 "Bebas",Impact,sans-serif;margin-top:22px;letter-spacing:.01em}}
h1 em{{display:block;font:400 .72em/.8 "Pincel",cursive;color:var(--amber);font-style:normal;transform:rotate(-3deg)}}
header p{{color:var(--muted);margin:28px auto 0;max-width:34em}}
.filtro{{display:flex;gap:8px;justify-content:center;flex-wrap:wrap;margin:22px 0 24px}}
.filtro button,.var button{{border:1px solid var(--line);border-radius:99px;padding:7px 15px;font-size:13px;background:var(--surface)}}
.filtro button[aria-pressed=true],.var button[aria-pressed=true]{{background:var(--amber);border-color:var(--amber);color:var(--void);font-family:"MontB",sans-serif}}</style>
<header><img src="{src("logo")}" alt="CF Designer"><h1>MOTION<em>graphics</em></h1>
<p>10 cenas animadas em tela cheia, 9:16, em preto e creme. Toque na animação para ampliar e copie o comando. Textos e fotos são exemplos</p>
<div class="filtro"><button type="button" data-f="preto" aria-pressed="true">Tudo preto</button><button type="button" data-f="creme" aria-pressed="false">Tudo creme</button></div></header>
<style>main{{display:grid;gap:18px;grid-template-columns:repeat(auto-fill,minmax(250px,1fr))}}
.card{{background:var(--surface);border:1px solid var(--line);border-radius:16px;overflow:hidden;display:flex;flex-direction:column}}
.tela{{display:block;position:relative;width:100%;padding:0}} .tela img{{display:block;width:100%;height:auto;aspect-ratio:9/16}}
.num{{position:absolute;top:10px;left:10px;font:400 20px/1 "Bebas",sans-serif;background:var(--amber);color:var(--void);border-radius:8px;padding:5px 9px 3px}}
.info{{padding:14px;display:flex;flex-direction:column;gap:9px;flex:1;align-items:flex-start}}
h2{{font:400 32px/.9 "Bebas",Impact,sans-serif;letter-spacing:.02em}}
.selo{{font-size:11px;border:1px solid var(--amber);color:var(--amber);border-radius:99px;padding:2px 9px}}
dl{{font-size:12.5px;color:var(--muted)}} dt{{color:var(--amber);font-family:"MontB",sans-serif;font-size:11px;margin-top:6px}}
.var{{display:flex;gap:6px}}
.cmd{{margin-top:auto;width:100%;display:flex;justify-content:space-between;align-items:center;gap:8px;background:var(--void);border:1px solid var(--line);border-radius:10px;padding:10px 11px;text-align:left}}
.cmd code{{font:500 12px ui-monospace,Menlo,monospace;user-select:all}} .cmd span{{color:var(--amber);font-size:11px}}
@media (max-width:560px){{main{{grid-template-columns:1fr 1fr;gap:10px;padding:0 10px}} .info{{padding:10px}} h2{{font-size:24px}} .faz{{font-size:12px}} dl{{display:none}} .cmd code{{word-break:break-all}} .cmd{{flex-direction:column;align-items:flex-start;gap:2px;padding:8px}} .cmd code{{font-size:10.5px}}}}</style>
<main>{"".join(cards)}</main>
<style>footer{{text-align:center;color:var(--muted);padding-top:30px;padding-bottom:40px;font-size:12.5px}}
dialog{{margin:auto;background:var(--surface);color:var(--ink);border:1px solid var(--amber);border-radius:16px;padding:12px;width:min(92vw,400px);max-height:94vh}}
dialog::backdrop{{background:rgba(0,0,0,.86)}} dialog img{{display:block;margin:auto;max-width:100%;max-height:64vh;border-radius:10px}}
dialog h3{{font:400 28px/.95 "Bebas",sans-serif;margin:10px 0 4px}} dialog dl{{display:block}} dialog button{{margin-top:10px;width:100%;border:1px solid var(--line);border-radius:10px;padding:10px}}</style>
<footer>Design system CFDesigner. Banco completo em 05/12/2026</footer>
<dialog id="zoom"><img alt=""><h3></h3><p></p><dl></dl><button type="button">Fechar</button></dialog>
<script>
const $=(s,e=document)=>[...e.querySelectorAll(s)];
const dlg=document.getElementById("zoom");
$(".tela").forEach(b=>b.onclick=()=>{{const c=b.closest(".card");dlg.querySelector("img").src=b.querySelector("img").src;dlg.querySelector("h3").textContent=c.querySelector("h2").textContent;dlg.querySelector("p").textContent=c.querySelector(".faz").textContent;dlg.querySelector("dl").innerHTML=c.querySelector("dl").innerHTML;dlg.showModal()}});
dlg.querySelector("button").onclick=()=>dlg.close();
dlg.onclick=e=>{{if(e.target===dlg)dlg.close()}};
const troca=(c,v)=>{{$(".var button",c).forEach(x=>{{const on=x.dataset.v===v;x.setAttribute("aria-pressed",on);if(on)c.querySelector(".tela img").src=x.dataset.src}})}};
$(".filtro button").forEach(b=>b.onclick=()=>{{$(".filtro button").forEach(x=>x.setAttribute("aria-pressed",x===b));$(".card").forEach(c=>troca(c,b.dataset.f))}});
$(".var button").forEach(b=>b.onclick=()=>{{troca(b.closest(".card"),b.dataset.v);$(".filtro button").forEach(x=>x.setAttribute("aria-pressed",$(".card").every(c=>c.querySelector(".var [aria-pressed=true]").dataset.v===x.dataset.f)))}});
$(".cmd").forEach(b=>b.onclick=async()=>{{const s=b.querySelector("span");try{{await navigator.clipboard.writeText(b.dataset.cmd);s.textContent="copiado"}}catch(e){{s.textContent="selecione o texto"}}setTimeout(()=>s.textContent="copiar",1500)}});
</script></body></html>'''

def main():
    anim, saida, unico = (pathlib.Path(a) for a in sys.argv[1:4])
    arquivos = {f"{i}-{v}": anim / f"{i}-{v}.webp" for i, *_ in E for v in ("preto", "creme")}
    arquivos.update({k: RAIZ / "node_modules/@fontsource" / v for k, v in FONTES.items()})
    arquivos["logo"] = LOGO
    rel = {}
    for k, p in arquivos.items():
        pasta = "fontes" if k in FONTES else "img" if k == "logo" else "anim"
        rel[k] = f"{pasta}/{k}{p.suffix}"
        (saida / pasta).mkdir(parents=True, exist_ok=True)
        shutil.copy(p, saida / rel[k])
    (saida / "index.html").write_text(pagina(rel.get))
    tipo = {".webp": "image/webp", ".png": "image/png", ".woff2": "font/woff2"}
    dados = {k: f"data:{tipo[p.suffix]};base64,{base64.b64encode(p.read_bytes()).decode()}" for k, p in arquivos.items()}
    unico.write_text(pagina(dados.get))
    print(json.dumps([{"as": v, "path": str((saida / v).resolve())} for v in ["index.html", *rel.values()]]))

if __name__ == "__main__":
    main()
