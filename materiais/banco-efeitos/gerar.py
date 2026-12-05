"""Gera o catálogo visual do banco de efeitos.

Uso: python3 gerar.py <pasta_com_anim> <pasta_saida> <arquivo_unico.html>
<pasta_com_anim> tem um .webp por efeito (nome do efeito; renderizado do demo em producoes/efeitos-*).
As animações não são versionadas (mostram o rosto do dono e pesam ~19 MB).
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

# (id, título, o que faz, o que mandar, quando usar, usa recorte)
E = [
 ("holofote", "Holofote", "O fundo escurece, entra uma luz âmbar e o texto gigante sobe atrás de você", "Vídeo 9:16 e 1 ou 2 linhas de texto", "Abertura ou frase de impacto", True),
 ("tela-dividida", "Tela dividida", "Cartões de vidro e título em cima, você embaixo", "Vídeo 9:16, 1 a 3 imagens e um título curto", "Mostrar referências enquanto fala", False),
 ("legenda-viva", "Legenda viva", "A frase no peito, com a palavra falada em âmbar", "Vídeo 9:16", "Fala corrida, em qualquer vídeo", False),
 ("checklist", "Checklist", "Um cartão inclinado marca cada item na hora em que você fala", "Título curto e os itens", "Listas e passo a passo", False),
 ("orbita-1", "Órbita 1", "Um anel de 8 vídeos gira ao redor do corpo, na frente e atrás", "Corpo inteiro com espaço dos lados e 8 clipes", "Mostrar portfólio", True),
 ("orbita-2", "Órbita 2", "13 vídeos soltos em três alturas ao redor do corpo", "Corpo inteiro e 8 a 13 clipes", "Muita variedade de trabalhos", True),
 ("titulo-gigante", "Título gigante", "Uma palavra enorme atrás de você e outra sobre o peito", "Vídeo 9:16 e 2 palavras curtas", "Gancho", True),
 ("linha-do-tempo-1", "Linha do tempo 1", "Painel no peito com três passos que acendem em ordem", "Um título curto por passo", "Processo em etapas", False),
 ("linha-do-tempo-2", "Linha do tempo 2", "Você na frente de uma página de editor com a timeline rodando", "Vídeo 9:16, imagens, clipes e 3 palavras", "Falar de edição e bastidores", True),
 ("widgets-de-vidro", "Widgets de vidro", "Três cartões de vidro com imagens: dois atrás de você e um no peito", "Vídeo 9:16, 7 imagens e 3 palavras", "Três itens com exemplos visuais", True),
 ("documentario", "Documentário", "Faixas de cinema, cor de filme e cortes para outras cenas com a voz seguindo", "Vídeo 9:16, clipes 9:16 e título do capítulo", "Contar história", False),
 ("papelaria", "Papelaria", "Mural de papel kraft, você com borda de adesivo e recortes colados", "Vídeo 9:16, 5 imagens e 3 palavras", "Tom artesanal, inspiração", True),
 ("telas-flutuando", "Telas flutuando", "O quarto escurece e telas com vídeos pairam em 3D atrás de você", "Vídeo 9:16, 7 clipes e 3 palavras", "Mostrar trabalhos em movimento", True),
 ("interface", "Interface", "Um app no peito digita a pergunta, envia e mostra as respostas", "Pergunta curta e 3 respostas com imagem", "Pergunta e resposta", False),
 ("titulo-laranja", "Título laranja", "Título dourado no peito e caixinhas laranja empilhando", "2 títulos curtos e 3 palavras", "Reforçar palavras-chave", False),
 ("moldura", "Moldura", "O vídeo recua para uma moldura sobre o fundo em grade", "2 títulos curtos e 3 palavras", "Explicação limpa", False),
 ("cartao-creme", "Cartão creme", "Tela creme e você saltando para fora de um cartão", "Vídeo 9:16, 2 títulos e a fala", "Só para dar destaque a algo importante", True),
 ("mapa", "Mapa", "Mapa real com zoom do estado até a cidade, sobre a fala", "Nome do estado, da cidade e um título", "Dizer de onde ou onde", False),
 ("barra-de-envio", "Barra de envio", "A barra digita e envia, e um gráfico sobe a cada palavra", "Frase curta e 3 palavras", "Evolução e resultado", False),
 ("cartoes", "Cartões", "Leque de três cartões que gira a cada palavra, com ícones ou fotos", "3 palavras, com ícones ou 3 fotos", "Três coisas, três opções", False),
]
NOTAS = {"cartao-creme": "Antes de uma peça final, o recorte do cabelo precisa de refinamento"}
VARIANTES = {"cartoes": [("cartoes", "Ícones"), ("cartoes-fotos", "Fotos")]}

def pagina(src):
    """src(chave) -> endereço do arquivo (relativo ou data:)."""
    cards = []
    for n, (i, t, faz, manda, quando, recorte) in enumerate(E, 1):
        var = ""
        if i in VARIANTES:
            var = '<div class="var">' + "".join(
                f'<button type="button" data-src="{src(v)}" aria-pressed="{"true" if k == 0 else "false"}">{r}</button>'
                for k, (v, r) in enumerate(VARIANTES[i])) + "</div>"
        nota = f'<p class="nota">{NOTAS[i]}</p>' if i in NOTAS else ""
        selo = '<span class="selo">usa recorte</span>' if recorte else ""
        cards.append(f'''<article class="card" id="{i}" data-recorte="{int(recorte)}">
<button type="button" class="tela" aria-label="Ampliar {t}"><img loading="lazy" width="360" height="640" alt="Animação do efeito {t}" src="{src(i)}"><span class="num">{n:02d}</span></button>
<div class="info"><h2>{t}</h2>{selo}<p class="faz">{faz}</p>
<dl><dt>Mande</dt><dd>{manda}</dd><dt>Use para</dt><dd>{quando}</dd></dl>{nota}{var}
<button type="button" class="cmd" data-cmd="/efeitos {i}"><code>/efeitos {i}</code><span>copiar</span></button></div></article>''')
    fontes = "".join(f'@font-face{{font-family:"{k}";src:url({src(k)}) format("woff2");font-display:swap}}' for k in FONTES)
    return f'''<!DOCTYPE html>
<html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Banco de Efeitos CF Designer</title>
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
<header><img src="{src("logo")}" alt="CF Designer"><h1>BANCO DE<em>efeitos</em></h1>
<p>20 efeitos aprovados para vídeos de fala. Toque na animação para ampliar e copie o comando para pedir o efeito</p>
<div class="filtro"><button type="button" data-f="todos" aria-pressed="true">Todos</button><button type="button" data-f="0" aria-pressed="false">Sem recorte</button><button type="button" data-f="1" aria-pressed="false">Usa recorte</button></div></header>
<style>main{{display:grid;gap:18px;grid-template-columns:repeat(auto-fill,minmax(250px,1fr))}}
.card{{background:var(--surface);border:1px solid var(--line);border-radius:16px;overflow:hidden;display:flex;flex-direction:column}}
.card[hidden]{{display:none}}
.tela{{display:block;position:relative;width:100%;padding:0}} .tela img{{display:block;width:100%;height:auto;aspect-ratio:9/16}}
.num{{position:absolute;top:10px;left:10px;font:400 20px/1 "Bebas",sans-serif;background:var(--amber);color:var(--void);border-radius:8px;padding:5px 9px 3px}}
.info{{padding:14px;display:flex;flex-direction:column;gap:9px;flex:1;align-items:flex-start}}
h2{{font:400 32px/.9 "Bebas",Impact,sans-serif;letter-spacing:.02em}}
.selo{{font-size:11px;border:1px solid var(--amber);color:var(--amber);border-radius:99px;padding:2px 9px}}
dl{{font-size:12.5px;color:var(--muted)}} dt{{color:var(--amber);font-family:"MontB",sans-serif;font-size:11px;margin-top:6px}}
.nota{{font-size:12px;border-left:2px solid var(--amber);padding-left:9px;color:var(--muted)}}
.var{{display:flex;gap:6px}}
.cmd{{margin-top:auto;width:100%;display:flex;justify-content:space-between;align-items:center;gap:8px;background:var(--void);border:1px solid var(--line);border-radius:10px;padding:10px 11px;text-align:left}}
.cmd code{{font:500 12px ui-monospace,Menlo,monospace;user-select:all}} .cmd span{{color:var(--amber);font-size:11px}}
@media (max-width:560px){{main{{grid-template-columns:1fr 1fr;gap:10px;padding:0 10px}} .info{{padding:10px}} h2{{font-size:24px}} .faz{{font-size:12px}} dl,.nota{{display:none}} .cmd{{flex-direction:column;align-items:flex-start;gap:2px;padding:8px}} .cmd code{{font-size:10.5px}}}}</style>
<main>{"".join(cards)}</main>
<style>footer{{text-align:center;color:var(--muted);padding-top:30px;padding-bottom:40px;font-size:12.5px}}
dialog{{margin:auto;background:var(--surface);color:var(--ink);border:1px solid var(--amber);border-radius:16px;padding:12px;width:min(92vw,400px);max-height:94vh}}
dialog::backdrop{{background:rgba(0,0,0,.86)}} dialog img{{display:block;margin:auto;max-width:100%;max-height:64vh;border-radius:10px}}
dialog h3{{font:400 28px/.95 "Bebas",sans-serif;margin:10px 0 4px}} dialog dl{{display:block}} dialog button{{margin-top:10px;width:100%;border:1px solid var(--line);border-radius:10px;padding:10px}}</style>
<footer>Design system CFDesigner. Banco fechado em 05/12/2026</footer>
<dialog id="zoom"><img alt=""><h3></h3><p></p><dl></dl><button type="button">Fechar</button></dialog>
<script>
const $=(s,e=document)=>[...e.querySelectorAll(s)];
const dlg=document.getElementById("zoom");
$(".tela").forEach(b=>b.onclick=()=>{{const c=b.closest(".card");dlg.querySelector("img").src=b.querySelector("img").src;dlg.querySelector("h3").textContent=c.querySelector("h2").textContent;dlg.querySelector("p").textContent=c.querySelector(".faz").textContent;dlg.querySelector("dl").innerHTML=c.querySelector("dl").innerHTML;dlg.showModal()}});
dlg.querySelector("button").onclick=()=>dlg.close();
dlg.onclick=e=>{{if(e.target===dlg)dlg.close()}};
$(".filtro button").forEach(b=>b.onclick=()=>{{$(".filtro button").forEach(x=>x.setAttribute("aria-pressed",x===b));$(".card").forEach(c=>c.hidden=b.dataset.f!=="todos"&&c.dataset.recorte!==b.dataset.f)}});
$(".var button").forEach(b=>b.onclick=()=>{{const c=b.closest(".card");$(".var button",c).forEach(x=>x.setAttribute("aria-pressed",x===b));c.querySelector(".tela img").src=b.dataset.src}});
$(".cmd").forEach(b=>b.onclick=async()=>{{const s=b.querySelector("span");try{{await navigator.clipboard.writeText(b.dataset.cmd);s.textContent="copiado"}}catch(e){{s.textContent="selecione o texto"}}setTimeout(()=>s.textContent="copiar",1500)}});
</script></body></html>'''

def main():
    anim, saida, unico = (pathlib.Path(a) for a in sys.argv[1:4])
    arquivos = {i: anim / f"{i}.webp" for i, *_ in E}
    arquivos.update({v: anim / f"{v}.webp" for lista in VARIANTES.values() for v, _ in lista})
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
