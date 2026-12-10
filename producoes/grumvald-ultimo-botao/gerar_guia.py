# Gera guia-grok.html (guia de produção com prompts copiáveis) a partir de PROMPTS-GROK.md
import re, html, pathlib
AQUI=pathlib.Path(__file__).parent; md=(AQUI/"PROMPTS-GROK.md").read_text()
blk={k:re.search(r"\*\*\["+k+r"\]\*\* (.+)",md).group(1) for k in ("GRUMVALD","BOTÃO","OFICINA","ESTILO")}
def exp(t):
    for k,v in blk.items(): t=t.replace(f"[{k}]",v)
    return re.sub(r"\s+"," ",t).strip()
ref={m.group(1):m.group(2) for m in re.finditer(r"- \*\*Ref (B|C), [^*]+\*\* (.+)",md)}
imgs=re.findall(r"^(\d+)\. (.+)$",md[md.index("## Imagens"):md.index("## Vídeos")],re.M)
tail=re.search(r"`(Keep Grumvald identical.+?)`",md).group(1)
vids=re.findall(r"^V(\d+): (.+)$",md,re.M)
tab=re.findall(r"^\| (\d+) \| (.+) \|$",md,re.M)
e=html.escape
def card(t,txt,sub=""):
    return f'<div class="c"><div class="h"><b>{e(t)}</b><button onclick="cp(this)">Copiar</button></div>{f"<p class=s>{e(sub)}</p>" if sub else ""}<pre>{e(txt)}</pre></div>'
H=f'''<!DOCTYPE html><html lang="pt-BR"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Grumvald: guia de produção no Grok</title>
<style>body{{margin:0;background:#0b0c0e;color:#f2f3f4;font:15px/1.6 Lato,system-ui,sans-serif;padding:24px}}main{{max-width:860px;margin:0 auto}}h1{{font:800 34px Montserrat,system-ui}}h2{{font:800 22px Montserrat,system-ui;margin-top:40px;color:#d9a441}}.c{{background:#13151a;border:1px solid #262a30;border-radius:14px;padding:14px;margin:12px 0}}.h{{display:flex;justify-content:space-between;align-items:center;gap:10px}}button{{background:#d9a441;border:0;border-radius:99px;padding:6px 14px;font-weight:700;cursor:pointer}}pre{{white-space:pre-wrap;margin:10px 0 0;font:13px/1.5 ui-monospace,monospace;color:#c4cbd2}}.s{{margin:6px 0 0;color:#9aa3ad;font-size:13px}}table{{border-collapse:collapse;width:100%}}td,th{{border-bottom:1px solid #262a30;padding:6px 8px;text-align:left}}li{{margin:6px 0}}</style>
<main><h1>Grumvald e o Último Botão<br>guia de produção no Grok</h1>
<p>Os desenhos do storyboard <b>não</b> entram no Grok. Eles só serviram para aprovar a história. No Grok entram as imagens realistas geradas pelos prompts abaixo, com as referências certas.</p>
<h2>Como fazer</h2><ol>
<li><b>Passo 0, referências:</b> anexe a foto do Grumvald (Ref A) e gere a folha de personagem (Ref B) e o cenário (Ref C). Confira: sem rabo, um escudo, machado no cinto, botão com 40% da altura dele.</li>
<li><b>Imagens, em ordem 1 a 10:</b> cada uma com as referências da tabela. Antes de seguir, confira a lista: rabo, escudo, machado, tamanho do botão, geografia.</li>
<li><b>Vídeos:</b> em cada clipe, suba só a imagem aprovada daquela cena, cole o prompt de vídeo, 9:16, maior duração possível, áudio ligado.</li>
<li><b>Voz:</b> se a voz do Grumvald mudar de um clipe para o outro, gere os clipes só com som ambiente e grave a narração à parte, em uma voz só.</li>
<li><b>Me mande os 10 MP4s.</b> Eu monto: cortes, narração, legenda, som e fecho.</li></ol>
<h2>Passo 0: referências</h2>
<div class="c"><b>Ref A</b><p class="s">Foto do Grumvald: arquivo producoes/grumvald-ultimo-botao/quadros/referencia-grumvald-foto.webp</p></div>
{card("Ref B: folha de personagem",exp(ref["B"]))}{card("Ref C: cenário",exp(ref["C"]))}
<h2>Qual referência anexar em cada imagem</h2><table><tr><th>Cena</th><th>Anexar</th></tr>{"".join(f"<tr><td>{a}</td><td>{e(b)}</td></tr>" for a,b in tab)}</table>
<h2>Imagens</h2>{"".join(card(f"Imagem {n}",exp(t)) for n,t in imgs)}
<h2>Vídeos</h2>{"".join(card(f"Vídeo {n}",t+" "+tail) for n,t in vids)}</main>
<script>function cp(b){{var t=b.closest('.c').querySelector('pre').textContent;try{{navigator.clipboard.writeText(t).then(function(){{b.textContent='Copiado'}},function(){{b.textContent='Selecione e copie'}})}}catch(x){{b.textContent='Selecione e copie'}}setTimeout(function(){{b.textContent='Copiar'}},1500)}}</script></html>'''
(AQUI/"guia-grok.html").write_text(H); print(len(H),len(imgs),len(vids),len(tab))
