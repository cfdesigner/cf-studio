# Gera storyboard.html (CFDesigner, tema preto). Uso: python3 gerar_storyboard.py
import base64, html, json, pathlib
A=pathlib.Path(__file__).parent; e=html.escape
b=lambda p,m='webp':f'data:image/{m};base64,'+base64.b64encode((A/p).read_bytes()).decode()
base=json.load(open(A/'../../.claude/skills/conteudo-viral/dna/sombra-e-lampada.json'))['prompt_base']
ev=' Avoid: face or head of the man in the suit, dots or pips on the giant tile, text, numbers, logos, flags, fire, explosions, smoke plumes, rubble, flat lighting, oversaturated colors, plastic skin.'
# n, ini, fim, titulo, mundo, o que se ve, camera, texto, som, pergunta, imagem
C=[
('01',0,2,'A mão encosta','frio','A mão de terno pousa na peça gigante. Nada mais se mexe, só a poeira na luz','De baixo para cima, aproximação quase imperceptível','2026 em âmbar, gravado na peça','Silêncio e uma respiração','Quem é? O que vai fazer?','pronta'),
('02',2,6,'A fila cai','frio','A mão empurra. Uma peça derruba a outra, e cada uma traz um ano','A câmera corre ao lado da queda','1898, 1961 e 1962 em branco, presos às peças','Três impactos graves e abafados','Isso já aconteceu antes?','falta'),
('03',6,8,'A mesa','quente','Noite de apagão. A senhora e os vizinhos jogam em volta da única luz da rua','Ampla, três quartos, parada','Nenhum','Grilos, rádio de pilha longe, pedras na mesa','Quem são eles?','pronta'),
('04',8,10,'O café treme','quente','Ondas no café. A luz da lamparina balança','Detalhe, foco na borda da xícara','Nenhum','Os impactos chegando de longe','Eles sabem o que vem?','pronta'),
('05',10,12,'A sombra avança','frio','A sombra da peça cobre a rua e a mesa. A chama quase apaga','Mesmo quadro da cena 3, parado','Nenhum','Tudo some','A luz vai apagar?','falta'),
('06',12,14,'Os dedos','frio','A mão de terno batuca os dedos na pedra, sem pressa','Fechado na mão','Nenhum','Só os dedos batucando','Ele vai empurrar de novo?','pronta'),
('07',14,19,'Ela segura','quente','A senhora levanta e apoia a mão na peça. Outra mão chega, depois outra. Lamparinas se acendem pela rua','Sobe junto com ela e abre até ver a rua','Nenhum','A percussão entra e cresce','Vão aguentar?','falta'),
('08',19,21,'De pé','frio','A peça volta a ficar de pé. A mão de terno já saiu, ficou só a luz fria','De baixo, igual à cena 1, sem a mão','Nenhum','A percussão corta seca','Resolve: a luz não apagou','falta'),
('09',21,23,'Cuba não é peça','quente','A mão da senhora bate uma pedra na mesa, com a lamparina firme ao lado','Fechado na mesa, parado','Cuba gigante em âmbar, não é peça pequeno em branco','A batida da pedra é o último som','Fecho','falta'),
('10',23,24,'Fecho','','Fundo preto e o seu logo branco, bem rápido','Parado','Só o logo','Silêncio','','edição')]
ST={'pronta':'Imagem pronta','falta':'Montagem minha, falta gerar','edição':'Feito na edição'}
P=[
('Cena 7','A senhora segura a peça','Imagem da mesa e a da mão e peça','Vertical 9:16. The same elderly Cuban woman from the reference, silver hair tied back, floral cotton dress, now standing in the same Havana street at night. She presses one open palm firmly against a colossal leaning ivory stone domino tile, with the same cracked surface as the reference, holding it up. Calm, dignified, determined face in three-quarter view, lit by a warm kerosene lamp from below. Two neighbors\' hands reach in and press the tile beside hers. Behind her, several small lamps are being lit in windows and doorways down the dark teal street. ',1),
('Cena 2','A fila caindo','Imagem da mão e peça','Vertical 9:16. Same colossal ivory stone domino tiles as the reference image, with the same aged cracked surface and one engraved horizontal line each. A row of three giant tiles inside the same dark industrial hall, caught mid-fall, each one tipping into the next, three-quarter view from low angle. The upper half of every tile is clean, blank and clearly visible. Dust rises at their base in the cold window light. No people. ',1),
('Cena 5','A sombra na mesa','Imagem da mesa nova','Keep this exact scene, same people, clothes, table, lamp, car and camera angle. A gigantic rectangular shadow, the shape of a domino tile, falls across the street and the buildings and covers most of the table. The lamp flame has shrunk to a tiny weak glow that barely lights the elderly woman\'s face. The people have stopped playing and look up toward the source of the shadow. Everything else sinks into dark teal. ',1),
('Cena 8','A peça de pé','Imagem da mão e peça','Keep this exact image, same tile, same cracks, same hall, windows, light and camera angle. Remove the man completely: no hand, no arm, no suit, no tie and no hand shadow. The giant tile stands alone and upright. Colder and darker light, only one strip of window light left on the stone. Change nothing else.',0),
('Cena 9','A pedra na mesa','Imagem do café e a da mesa','Vertical 9:16. Close-up, table level, three-quarter view. The hand of the same elderly Cuban woman, weathered skin, edge of a floral cotton sleeve, has just slammed one small ivory domino tile face down on the same worn wooden table. Her fingers still rest on it. The kerosene lamp burns steady beside her hand and the same black coffee cup sits slightly out of focus. The upper half of the frame is empty dark teal shadow, left free. ',1)]
T=24
CT=dict(zip([c[0] for c in C],['A mão','A fila cai','A mesa','O café','A sombra','Os dedos','Ela segura','De pé','A pedra','']))
def fita(k,v): return ''.join(f'<span class="{c}" style="left:{a/T*100:.2f}%;width:{(z-a)/T*100:.2f}%">{e(t)}</span>' for a,z,t,c in v)
cenas=''.join(f'''<article id="cena-{n}"><img src="{b(f'storyboard/{n}.webp')}" alt="Quadro da cena {int(n)}: {e(ve)}" width="720" height="1280"><div><p class="t">{a} a {z} s</p><h3>{e(t)}</h3><p>{e(ve)}</p><dl><dt>Câmera</dt><dd>{e(cam)}</dd><dt>Texto</dt><dd>{e(tx)}</dd><dt>Som</dt><dd>{e(so)}</dd>{f'<dt>No ar</dt><dd>{e(pe)}</dd>' if pe else ''}</dl><p class="st {'ok' if s in('pronta','edição') else ''}">{ST[s]}</p></div></article>''' for n,a,z,t,mu,ve,cam,tx,so,pe,s in C)
pr=''.join(f'''<details{' open' if i==0 else ''}><summary><b>{e(c)}</b> {e(t)}</summary><p>Enviar como referência: {e(r)}</p><pre id="p{i}">{e(x+(base+ev.replace('face or head of the man in the suit, ','') if full else ''))}</pre><button type="button" data-p="p{i}">Copiar prompt</button></details>''' for i,(c,t,r,x,full) in enumerate(P))
H=f'''<!DOCTYPE html><html lang="pt-BR"><head><meta charset="utf-8"><title>Storyboard Cuba não é peça</title>
<meta name="claude:search" content="Storyboard de um Reels vertical de 24 segundos chamado Cuba não é peça. Mostra os quadros das dez cenas, a linha do tempo de imagem, texto e som e os prompts das imagens que faltam. Página preta com âmbar, no visual CFDesigner.">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Lato:wght@400;700&family=Montserrat:wght@600;700;800&display=swap">
<style>
:root{{color-scheme:dark;--bg:#0b0c0e;--p:#13151a;--l:#2a2e35;--t:#f2f3f4;--m:#a7b0b9;--a:#d9a441;--f:#5f9490}}
*{{box-sizing:border-box;min-width:0}}html{{scroll-behavior:smooth}}
body{{margin:0;background:var(--bg);color:var(--t);font:16px/1.5 Lato,system-ui,sans-serif;overflow-x:clip}}
h1,h2,h3,.t,.st,summary,button,nav{{font-family:Montserrat,"Segoe UI",sans-serif}}h1,h2,h3{{margin:0;line-height:1.05;letter-spacing:-.02em;text-wrap:balance}}
.w{{max-width:1180px;margin:auto;padding-left:max(24px,env(safe-area-inset-left,0px));padding-right:max(24px,env(safe-area-inset-right,0px))}}
header{{padding-top:max(28px,env(safe-area-inset-top,0px));border-bottom:1px solid #d9a44147}}
header .w{{display:grid;grid-template-columns:minmax(0,1.1fr) minmax(0,.9fr);gap:40px;align-items:end}}
header .logo{{height:26px;display:block;margin-bottom:44px}}header h1{{font-size:clamp(44px,7.4vw,92px);font-weight:800;line-height:.9}}
header p{{max-width:44ch;color:#d3d8dd;font-size:17px}}header .hero{{width:100%;height:clamp(340px,56vw,620px);object-fit:cover;object-position:50% 40%;display:block}}
.fatos{{display:flex;flex-wrap:wrap;gap:10px 28px;padding:0 0 34px;margin:26px 0 0;list-style:none;color:var(--m)}}.fatos b{{display:block;color:var(--t);font:700 17px Montserrat,sans-serif}}
section{{padding-top:64px}}h2{{font-size:clamp(28px,4vw,44px);font-weight:800}}section>.w>p{{color:var(--m);max-width:62ch;margin:12px 0 26px}}
.scroll{{overflow-x:auto;padding-bottom:10px}}.tl{{min-width:920px}}.tl .r{{position:relative;height:46px;margin-left:76px;border-bottom:1px solid var(--l)}}.tl .r>i{{position:absolute;left:-76px;top:13px;font-style:normal;color:var(--m);font-size:14px}}
.tl .r span{{position:absolute;top:5px;height:36px;border:1px solid var(--bg);border-radius:7px;padding:8px 8px 0;font-size:13px;line-height:1.4;overflow:hidden;white-space:nowrap;text-overflow:ellipsis;background:#252a31}}
.tl .r .q{{background:#8a6224}}.tl .r .f{{background:#24494a}}.tl .r .a{{background:var(--a);color:#0b0c0e;font-weight:700}}.tl .r .n{{background:none;color:var(--m);border:0;overflow:visible;padding-left:0}}
.c{{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:44px 32px}}article{{display:grid;grid-template-columns:minmax(0,46%) minmax(0,1fr);gap:20px;align-items:start}}
article img{{width:100%;height:auto;border-radius:14px;display:block;border:1px solid var(--l)}}article h3{{font-size:23px;font-weight:700}}article p{{margin:8px 0}}.t{{color:var(--a);font-weight:700;font-size:14px;margin-top:0}}
dl{{margin:14px 0;font-size:14.5px;line-height:1.4}}dt{{color:var(--m);font-size:13px}}dd{{margin:0 0 9px}}.st{{display:inline-block;font-size:13px;font-weight:600;color:#f1d9a3;border:1px solid #d9a44199;border-radius:99px;padding:4px 11px}}.st.ok{{color:var(--m);border-color:var(--l)}}
details{{border-top:1px solid var(--l);padding:4px 0}}summary{{cursor:pointer;padding:14px 0;font-weight:600;font-size:17px}}summary b{{color:var(--a);margin-right:8px}}details p{{color:var(--m);margin:0 0 10px}}
pre{{white-space:pre-wrap;overflow-wrap:anywhere;background:var(--p);border:1px solid var(--l);border-radius:12px;padding:16px;font:14px/1.5 ui-monospace,monospace;margin:0 0 12px}}
button{{background:var(--a);color:#0b0c0e;border:0;border-radius:99px;min-height:44px;padding:0 22px;font-weight:700;font-size:14px;cursor:pointer;margin-bottom:18px}}:focus-visible{{outline:3px solid #fff;outline-offset:3px}}
ul.d{{margin:26px 0 0;padding:0 0 70px;list-style:none;max-width:70ch}}ul.d li{{padding:14px 0;border-top:1px solid var(--l)}}ul.d b{{color:var(--t)}}ul.d li{{color:#d3d8dd}}
@media(max-width:860px){{.c{{grid-template-columns:minmax(0,1fr)}}}}@media(max-width:560px){{header .w{{grid-template-columns:minmax(0,1fr);gap:0}}header .logo{{margin-bottom:28px}}article{{gap:16px}}article h3{{font-size:20px}}}}
@media(prefers-reduced-motion:reduce){{html{{scroll-behavior:auto}}}}
</style></head><body>
<header><div class="w"><div><img class="logo" src="{b('../../design-systems/cfdesigner/assets/logos/cfdesigner-horizontal-white.png','png')}" alt="cfdesigner"><h1>Cuba não é peça</h1><p>E se um império jogasse dominó com o mundo, e uma ilha se recusasse a cair?</p><ul class="fatos"><li><b>24 segundos</b>vertical, 9:16</li><li><b>9 cenas e o fecho</b>tudo gerado por IA</li><li><b>Sem fala</b>som e imagem contam</li></ul></div><img class="hero" src="{b('storyboard/01.webp')}" alt="Mão de terno encostada na peça gigante com o ano 2026"></div></header>
<main><section><div class="w"><h2>A luz vai apagar?</h2><p>Essa pergunta segura a pessoa até o fim. O poder é sempre frio, e a mesa cubana é sempre quente.</p>
<div class="scroll" tabindex="0" role="region" aria-label="Linha do tempo"><div class="tl">
<div class="r"><i>Tempo</i>{fita('',[(t,t+2,f'{t} s','n') for t in range(0,24,2)])}</div>
<div class="r"><i>Imagem</i>{fita('',[(c[1],c[2],CT[c[0]],{'frio':'f','quente':'q'}.get(c[4],'')) for c in C])}</div>
<div class="r"><i>Texto</i>{fita('',[(0,2,'2026','a'),(2,6,'1898, 1961, 1962',''),(21,23,'Frase final','a'),(23,24,'','')])}</div>
<div class="r"><i>Som</i>{fita('',[(0,2,'Silêncio',''),(2,6,'Impactos graves',''),(6,8,'Rua, grilos',''),(8,10,'Ao longe',''),(12,14,'Dedos',''),(14,19,'Percussão crescendo',''),(21,23,'Pedra','')])}</div></div></div></div></section>
<section><div class="w"><h2>As cenas</h2><p>Os quadros marcados como montagem foram feitos por mim com as suas imagens, só para mostrar a ideia. A imagem final deles ainda precisa ser gerada.</p><div class="c">{cenas}</div></div></section>
<section><div class="w"><h2>Cinco imagens para fechar</h2><p>Comece pela cena 7, a mais importante. A cena 6 sai da imagem da mão, já pronta.</p>{pr}</div></section>
<section><div class="w"><h2>O que muda na edição</h2><ul class="d"><li><b>Cor:</b> escureço a imagem da mão, que veio mais clara, e apago o resto de luz laranja no fim da rua, como nos quadros 1 e 3</li><li><b>Texto:</b> anos, frase final e logo entram na edição, no estilo CFDesigner. A IA não gera nenhum texto</li><li><b>Âmbar:</b> só no 2026 e em Cuba, para ligar a ameaça à resposta</li><li><b>Cortes:</b> secos, sem efeito de transição</li><li><b>Antes de postar:</b> conferir de novo as notícias do dia e marcar o rótulo de conteúdo feito com IA</li></ul></div></section></main>
<script>{{for(const b of document.querySelectorAll('button[data-p]'))b.onclick=async()=>{{const p=document.getElementById(b.dataset.p);try{{await navigator.clipboard.writeText(p.textContent);b.textContent='Copiado'}}catch{{getSelection().selectAllChildren(p);b.textContent='Selecionado, copie'}}setTimeout(()=>b.textContent='Copiar prompt',1800)}}}}</script></body></html>'''
(A/'storyboard.html').write_text(H); print(len(H)//1024,'KB')
