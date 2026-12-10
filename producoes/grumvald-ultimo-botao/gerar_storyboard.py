# Gera storyboard.html de "Grumvald e o Último Botão" (CFDesigner, linguagem A: preto, âmbar, vidro esfumaçado).
# Usa o CSS/estrutura do modelo do ep. 05. Quadros: se existir quadros/desenhos/cena-NN.webp usa o desenho; senão usa o quadro vetorial provisório.
# Uso: python3 producoes/grumvald-ultimo-botao/gerar_storyboard.py
import html, pathlib, base64, io, re, urllib.parse
from PIL import Image
AQUI = pathlib.Path(__file__).parent
RAIZ = AQUI.parent.parent
MODELO = RAIZ / "producoes/serie-conteudos-cfdesigner/ep05-ia-vs-tradicional/storyboard-modelo.html"
W, H = 270, 480
AMB = "#d9a441"
esc = html.escape

# ---------- quadros vetoriais provisórios ----------
DEFS = f'''<defs>
<radialGradient id="gl" cx=".8" cy=".12" r=".9"><stop offset="0" stop-color="#f3b94d" stop-opacity=".55"/><stop offset=".5" stop-color="#d9a441" stop-opacity=".14"/><stop offset="1" stop-color="#0b0c0e" stop-opacity="0"/></radialGradient>
<linearGradient id="wood" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4a3322"/><stop offset="1" stop-color="#241810"/></linearGradient>
<linearGradient id="steel" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#5d646c"/><stop offset=".5" stop-color="#b9c0c7"/><stop offset="1" stop-color="#4b5158"/></linearGradient>
<linearGradient id="cat" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#8d949b"/><stop offset="1" stop-color="#5a6067"/></linearGradient>
<filter id="bl"><feGaussianBlur stdDeviation="3"/></filter>
</defs>'''

def grum(x, y, s=1.0, flip=1, pose="stand"):
    """Grumvald simplificado: pés em (x,y), ~40 unidades de altura."""
    r = f'<g transform="translate({x} {y}) scale({s*flip} {s})">'
    r += '<ellipse cx="0" cy="1" rx="14" ry="3" fill="#000" opacity=".35"/>'
    r += '<rect x="-8" y="-12" width="6" height="12" rx="2" fill="#5b4a3b"/><rect x="2" y="-12" width="6" height="12" rx="2" fill="#5b4a3b"/>'
    r += '<rect x="-11" y="-30" width="22" height="22" rx="8" fill="#6b5846"/>'
    r += '<rect x="-9" y="-27" width="18" height="15" rx="5" fill="#4a3524"/>'
    r += '<circle cx="-4" cy="-21" r="1.6" fill="#d9a441"/><circle cx="1" cy="-23" r="1.4" fill="#e8d9b8"/><circle cx="5" cy="-20" r="1.5" fill="#d9a441"/>'
    r += '<circle cx="-7" cy="-40" r="4.2" fill="#6b5846"/><circle cx="7" cy="-40" r="4.2" fill="#6b5846"/>'
    r += '<ellipse cx="0" cy="-34" rx="10" ry="9.5" fill="#8a7560"/>'
    r += '<ellipse cx="2.5" cy="-31" rx="6.5" ry="4.8" fill="#b09c85"/><ellipse cx="6.8" cy="-32" rx="1.8" ry="1.3" fill="#1b1410"/>'
    r += '<circle cx="-1.5" cy="-36" r="1.7" fill="#f2b84b"/><circle cx="5" cy="-36" r="1.5" fill="#f2b84b"/>'
    r += '<circle cx="-14" cy="-20" r="9.5" fill="#aeb4ba" stroke="#6b7078" stroke-width="1.6"/><circle cx="-14" cy="-20" r="4" fill="none" stroke="#6b7078" stroke-width="1"/>'
    r += '<path d="M10 -22 L20 -34" stroke="#3a3027" stroke-width="2.2" stroke-linecap="round"/><path d="M17 -38 L24 -33 L19 -30 Z" fill="#9aa0a6"/>'
    r += '</g>'
    return r

def botao(x, y, r=7, rot=0):
    return (f'<g transform="translate({x} {y}) rotate({rot})"><circle r="{r}" fill="#e7dcc4" stroke="#b9ab8c" stroke-width="1.4"/>'
            f'<circle r="{r*0.62}" fill="none" stroke="#b9ab8c" stroke-width=".8"/>'
            f'<circle cx="{-r*.2}" cy="{-r*.2}" r="{r*.13}" fill="#6a5d44"/><circle cx="{r*.2}" cy="{-r*.2}" r="{r*.13}" fill="#6a5d44"/>'
            f'<circle cx="{-r*.2}" cy="{r*.2}" r="{r*.13}" fill="#6a5d44"/><circle cx="{r*.2}" cy="{r*.2}" r="{r*.13}" fill="#6a5d44"/></g>')

def bg(): return f'<rect width="{W}" height="{H}" fill="#0b0c0e"/>'
def glow(): return f'<rect width="{W}" height="{H}" fill="url(#gl)"/>'
def bench(top=300):
    s = f'<rect y="{top}" width="{W}" height="{H-top}" fill="url(#wood)"/>'
    for k in range(1, 6):
        yy = top + k * (H - top) / 6
        s += f'<line x1="0" y1="{yy}" x2="{W}" y2="{yy+ (k*2)}" stroke="#1a110a" stroke-width="1.2" opacity=".6"/>'
    s += f'<line x1="0" y1="{top}" x2="{W}" y2="{top}" stroke="#d9a441" stroke-opacity=".35"/>'
    return s
def vig(): return f'<rect width="{W}" height="{H}" fill="none" stroke="#000" stroke-opacity=".0"/>'

def sv(inner): return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" width="{W*2}" height="{H*2}">{DEFS}{inner}</svg>'

def f1():
    s = bg() + glow() + bench(250)
    s += '<rect x="20" y="214" width="96" height="40" rx="3" fill="#6b3a2a"/><rect x="20" y="214" width="96" height="8" fill="#8a4f39"/>' + grum(70, 214, 1.0)
    s += f'<rect x="0" y="400" width="{W}" height="80" fill="#050506"/><path d="M0 400 L{W} 400" stroke="#d9a441" stroke-opacity=".5" stroke-width="2"/>'
    s += '<path d="M60 330 Q130 350 205 392" stroke="#e7dcc4" stroke-width="2" fill="none" stroke-dasharray="5 6" opacity=".6"/>'
    s += botao(205, 388, 10, 30)
    s += '<path d="M236 405 L246 440" stroke="#d9a441" stroke-width="1.5" stroke-dasharray="3 4" opacity=".7"/>'
    return sv(s)
def f2():
    s = bg() + glow()
    s += '<path d="M-10 330 L290 150 L290 300 L-10 480 Z" fill="#6b3a2a"/><path d="M-10 330 L290 150 L290 166 L-10 346 Z" fill="#8a4f39"/>'
    s += '<path d="M-10 380 L290 200" stroke="#2a1812" stroke-width="2"/>'
    s += f'<g transform="rotate(-30 150 250)">{grum(150, 290, 2.1)}</g>'
    s += botao(30, 180, 8, 20) + '<path d="M44 176 Q70 160 90 160" stroke="#e7dcc4" stroke-width="1.5" opacity=".5" fill="none"/>'
    return sv(s)
def f3():
    s = bg() + glow() + bench(330)
    s += ''.join(f'<path d="M{20+k*38} 150 L{40+k*38} 250 L{k*38} 250 Z" fill="#7f868d"/>' for k in range(7))
    s += '<rect x="0" y="250" width="270" height="22" fill="#70777e"/>'
    s += '<g transform="rotate(-18 100 340)"><rect x="-20" y="330" width="260" height="28" rx="12" fill="#c0392b"/><rect x="200" y="338" width="130" height="12" fill="url(#steel)"/></g>'
    s += '<g transform="rotate(-8 160 410)"><rect x="-30" y="398" width="330" height="26" rx="12" fill="#e0a02a"/></g>'
    s += grum(140, 330, 1.25, 1)
    return sv(s)
def f4():
    s = bg() + glow() + bench(340)
    s += '<path d="M-20 420 Q10 230 120 200 Q250 190 300 330 L300 480 L-20 480Z" fill="url(#cat)"/>'
    s += ''.join(f'<path d="M{60+k*40} {215+k*6} Q{80+k*40} 280 {55+k*40} 330" stroke="#3d4349" stroke-width="7" fill="none" opacity=".55"/>' for k in range(5))
    s += '<path d="M60 250 Q80 235 110 248" stroke="#1d2126" stroke-width="3" fill="none" stroke-linecap="round"/>'
    s += '<ellipse cx="90" cy="420" rx="46" ry="26" fill="#7a8087"/><path d="M52 432 L128 432" stroke="#444a50" stroke-width="2"/>'
    s += botao(160, 440, 9, 20)
    s += grum(215, 440, 1.05, -1)
    return sv(s)
def f5():
    s = bg()
    s += '<rect width="270" height="480" fill="#1a1d20"/><ellipse cx="135" cy="240" rx="150" ry="110" fill="#f2c94c"/>'
    s += '<ellipse cx="135" cy="240" rx="150" ry="110" fill="none" stroke="#a9781b" stroke-width="3"/>'
    s += '<ellipse cx="135" cy="240" rx="22" ry="94" fill="#0b0c0e"/>'
    s += '<g transform="translate(135 285)">' + grum(0, 0, 0.6) + '</g>'
    s += '<path d="M-20 140 Q135 60 290 140 L290 -10 L-20 -10Z" fill="#555b61"/><path d="M-20 340 Q135 400 290 340 L290 500 L-20 500Z" fill="#555b61" opacity=".0"/>'
    s += '<path d="M-20 345 Q135 280 290 345 L290 500 L-20 500Z" fill="#555b61"/>'
    s += '<path d="M-20 140 Q135 60 290 140" stroke="#2a2e32" stroke-width="4" fill="none"/>'
    return sv(s)
def f6():
    s = bg() + glow() + bench(250)
    s += '<ellipse cx="135" cy="360" rx="150" ry="75" fill="#cfe6f2" opacity=".55"/><ellipse cx="135" cy="360" rx="150" ry="75" fill="none" stroke="#fff" stroke-opacity=".6" stroke-width="2"/>'
    s += '<path d="M60 340 Q90 330 120 340" stroke="#fff" stroke-width="3" opacity=".7" fill="none" stroke-linecap="round"/>'
    s += '<g>' + grum(135, 385, 1.7) + '</g><ellipse cx="135" cy="385" rx="46" ry="14" fill="#cfe6f2" opacity=".7"/>'
    s += botao(112, 352, 11, 15)
    s += ''.join(f'<path d="M{150+k*14} 365 Q{180+k*8} 330 {200+k*4} 300" stroke="#e8f4fa" stroke-width="2.2" fill="none" opacity=".75"/>' for k in range(3))
    return sv(s)
def f7():
    s = bg() + glow()
    s += '<path d="M60 -10 L210 -10 L240 480 L20 480 Z" fill="#1d2a3d"/>'
    s += ''.join(f'<path d="M{50+k*3} {k*60-10} L{220-k*2} {k*60-10}" stroke="#334766" stroke-width="1" stroke-dasharray="3 4"/>' for k in range(9))
    s += '<rect x="196" y="40" width="26" height="80" rx="5" fill="#3b2a1d"/><path d="M209 120 L209 330" stroke="#e7dcc4" stroke-width="2.4"/>'
    s += '<g transform="translate(209 300)">' + grum(0, 0, 1.0) + '</g>' + botao(228, 270, 8, 10)
    s += '<rect x="0" y="440" width="270" height="40" fill="#050506"/><rect x="170" y="430" width="70" height="10" fill="#6b4a2f"/>'
    return sv(s)
def f8():
    s = bg() + f'<rect x="0" y="0" width="{W}" height="{H}" fill="#2a2418"/><rect width="{W}" height="{H}" fill="url(#gl)"/>'
    s += ''.join(f'<line x1="0" y1="{k*14}" x2="{W}" y2="{k*14}" stroke="#3a3322" stroke-width="1"/>' for k in range(35))
    s += '<path d="M30 190 C50 150, 70 230, 90 190 S130 150, 150 190 S190 230, 210 190 S240 160, 250 180" stroke="#f1e6c8" stroke-width="3.2" fill="none" stroke-dasharray="7 4" stroke-linecap="round"/>'
    s += '<path d="M60 240 C90 215, 110 265, 140 240 S190 220, 215 245" stroke="#f1e6c8" stroke-width="3" fill="none" stroke-dasharray="7 4" stroke-linecap="round"/>'
    s += '<g transform="rotate(-6 80 360)">' + grum(80, 380, 1.5, 1) + '</g>'
    return sv(s)
def f9():
    s = bg() + glow() + f'<rect width="{W}" height="{H}" fill="#1d2a3d"/><rect width="{W}" height="{H}" fill="url(#gl)"/>'
    s += botao(140, 300, 36, 0).replace('#e7dcc4', '#e7dcc4')
    s += '<g transform="rotate(-50 135 240)"><rect x="-60" y="236" width="360" height="8" rx="4" fill="url(#steel)"/><ellipse cx="-40" cy="240" rx="6" ry="2.5" fill="#0b0c0e"/></g>'
    s += '<path d="M40 100 C60 200, 100 150, 120 270" stroke="#e7dcc4" stroke-width="2.4" fill="none"/>'
    s += grum(60, 440, 1.5, 1)
    return sv(s)
def f10():
    s = bg() + glow()
    s += '<ellipse cx="135" cy="330" rx="130" ry="150" fill="#1d2a3d"/><ellipse cx="135" cy="250" rx="108" ry="46" fill="#070b12"/>'
    s += '<ellipse cx="135" cy="395" rx="62" ry="38" fill="#6b5846"/><circle cx="105" cy="385" r="22" fill="#8a7560"/><circle cx="92" cy="368" r="8" fill="#6b5846"/><circle cx="118" cy="365" r="8" fill="#6b5846"/>'
    s += '<path d="M97 388 Q105 393 112 388" stroke="#2a2118" stroke-width="2" fill="none" stroke-linecap="round"/>'
    s += '<ellipse cx="135" cy="395" rx="40" ry="26" fill="#d9a441" opacity=".18" filter="url(#bl)"/>'
    s += '<rect x="170" y="-10" width="40" height="150" rx="18" fill="#c99a78"/><rect x="214" y="-10" width="36" height="130" rx="16" fill="#d3a687"/><rect x="128" y="-10" width="38" height="110" rx="17" fill="#bd8f6e"/>'
    return sv(s)

# ---------- cenas ----------
scenes = []
def add(**k): scenes.append(k)
add(n=1, fase="alc", nome="O botão cai", botao="Gancho", svg=f1(), texto="",
    fala="Era só um botão.",
    imagem="Oficina de noite, só o abajur âmbar. Uma cadeira com o casaco azul pendurado no encosto; no peito falta um botão e uma agulha com linha creme está espetada ao lado do buraco (o criador estava remendando). O botão se solta, cai no assento e rola para a borda. Grumvald, o guardião do casaco, está de pé no assento ao lado do bolso aberto, que é a cama dele. Ao fundo, no chão embaixo da bancada, a almofada com o gato Mimo dormindo.",
    camera="Travelling baixo, acompanhando o botão pelo lado, em três quartos.",
    tecnica="Botão com rastro de movimento; no fim, ele passa da borda e tomba.",
    transicao="Corte seco para a cena 2, na batida do tilintar.",
    som="Tilintar metálico do botão no silêncio da oficina. Sem música ainda.",
    atencao="Os 3 primeiros segundos são o gancho: o botão já tem de estar rolando, sem abertura lenta. Escala é tudo: o botão tem de parecer pesado.")
add(n=2, fase="alc", nome="Despertar", botao="Gancho", svg=f2(), texto="",
    fala="Mas ele sabia o que aquele botão valia.",
    imagem="O botão despenca da borda da cadeira e cai no chão. Grumvald desce pela perna da cadeira, agarrado com as garras, e vê o botão rolando para longe pelo assoalho, com rastro pontilhado. Machado no cinto, escudo no braço esquerdo.",
    camera="Travelling lateral seguindo a corrida, subindo no fim para revelar a oficina gigante.",
    tecnica="Corrida com o pelo se movendo; sobe a câmera na última batida.",
    transicao="Corte seco.",
    som="Passos miúdos e abafados; ambiente da noite.",
    atencao="O rosto precisa mostrar decisão, não susto. Ele é teimoso, não medroso.")
add(n=3, fase="ret", nome="As montanhas de ferro", botao="Jornada", svg=f3(), texto="",
    fala="A oficina era um mundo inteiro. E ele era pequeno demais para ela.",
    imagem="No chão da oficina: chaves de fenda caídas como troncos, uma serra encostada na parede como cordilheira de dentes, martelos como pedras. Grumvald atravessa e escala; lá na frente, pequeno, o botão rola. Ao fundo, as pernas da bancada.",
    camera="Guindaste: sobe e recua devagar para mostrar a escala das ferramentas.",
    tecnica="Poeira no ar à luz âmbar; Grumvald minúsculo no quadro.",
    transicao="Corte seco.",
    som="Rangidos metálicos leves; vento baixo de oficina.",
    atencao="Aqui entra a visão ampla em três quartos: ferramentas grandes, herói pequeno. Se o Grok errar a escala, repetir.")
add(n=4, fase="ret", nome="O gigante adormecido", botao="Jornada", svg=f4(), texto="",
    fala="Só que o botão parou ao lado do dono da noite.",
    imagem="Embaixo da bancada, Mimo, o gato cinza listrado, dorme enrolado numa almofada no chão. O botão parou encostado na beirada da almofada, ao lado da pata. Grumvald se aproxima na ponta dos pés, machado no cinto, escudo baixo.",
    camera="Empurrada lenta (push-in) por trás do ombro de Grumvald.",
    tecnica="Barriga do gato subindo e descendo; vibração leve no tampo.",
    transicao="Corte seco para o olho do gato.",
    som="Ronronar grave e baixo; respiração profunda.",
    atencao="O gato nunca é vilão: está só dormindo. Nada de dentes nem garras.")
add(n=5, fase="ret", nome="O olho aberto", botao="Jornada", svg=f5(), texto="",
    fala="Ninguém acorda um gigante. Só se espera ele sonhar de novo.",
    imagem="Close extremo: o olho amarelo do gato abre pela metade, a pupila fina se ajusta. Dentro dela, o reflexo minúsculo de Grumvald congelado, escudo erguido. Dois segundos depois, a pálpebra fecha.",
    camera="Macro, push-in muito lento; depois parado.",
    tecnica="Pupila dilata e foca; pálpebra fecha devagar.",
    transicao="Corte seco.",
    som="Um drone grave de tensão; uma respiração pesada no fim.",
    atencao="Cena mais tensa e mais silenciosa. O reflexo de Grumvald no olho é o detalhe que vende; se não vier, gerar de novo.")
add(n=6, fase="ret", nome="A poça de cola", botao="Jornada", svg=f6(), texto="",
    fala="Cada passo ficava mais pesado. Mas ele não soltou.",
    imagem="Na volta, um frasco de cola tombado no chão formou uma poça entre a almofada e a cadeira. O botão agora está amarrado nas costas dele com uma tira de couro. Grumvald afunda até os joelhos e é a única hora em que o machado está na mão: ele corta os fios de cola que esticam e estalam, e depois o guarda de volta no cinto.",
    camera="Plano médio lateral, leve tremor de câmera na mão.",
    tecnica="Fios de cola esticando e voltando; reflexo dançando na superfície.",
    transicao="Corte seco.",
    som="Sons úmidos e grudentos, bem baixos.",
    atencao="A cola tem de parecer cola (viscosa), não água. Reflexo do abajur na superfície ajuda.")
add(n=7, fase="ret", nome="A subida", botao="Jornada", svg=f7(), texto="",
    fala="O casaco estava lá em cima. Como sempre esteve.",
    imagem="A manga do casaco desce até o chão. Grumvald sobe por ela, agarrado ao tecido, botão amarrado nas costas, machado no cinto. Lá embaixo, o assoalho ficou pequeno.",
    camera="Contra-plongée, inclina para cima acompanhando a subida e recua para mostrar a altura.",
    tecnica="Linha balançando de leve; tecido da manga com textura.",
    transicao="Fusão curta para o forro do casaco.",
    som="Roçar de tecido; um sopro de silêncio.",
    atencao="A sensação é de vertigem. Cuidado para as mãos dele segurarem o fio de verdade.")
add(n=8, fase="mar", nome="A descoberta", botao="Emoção", svg=f8(), texto="",
    fala="Não era um botão qualquer. Era o último ponto que alguém deu com amor.",
    imagem="No peito do casaco, a lapela dobrada mostra o forro com um bordado antigo em linha creme (flores e ramos, sem letras). Perto, o buraco do botão e a agulha ainda espetada. Grumvald toca os pontos com a pata e os olhos suavizam.",
    camera="Empurrada lenta e suave sobre o bordado; a luz âmbar aumenta um pouco.",
    tecnica="Close do bordado em macro, trama do tecido visível.",
    transicao="Corte seco.",
    som="Piano muito baixo e suave entra aqui, sem voz.",
    atencao="Bordado só com flores e ramos, sem letras: o Grok erra texto. O sentimento vem do rosto dele.")
add(n=9, fase="mar", nome="O ponto final", botao="Emoção", svg=f9(), texto="",
    fala="Ele costurou como quem guarda uma promessa.",
    imagem="Ele tira o botão das costas, apoia no buraco do peito e usa a agulha que já estava espetada no casaco: três voltas, o fio aperta a cada puxada, o último nó com os dentes. Escudo largado ao lado, machado no cinto.",
    camera="Close firme, troca de foco (rack focus) da agulha para o rosto.",
    tecnica="Fio esticando; botão fixando no tecido.",
    transicao="Corte seco.",
    som="Fio e tecido bem baixos; o piano cresce de leve.",
    atencao="Agulha e linha são adereços difíceis para IA. Se vier torto, simplificar: ele só amarra o fio no botão.")
add(n=10, fase="mar", nome="O sono", botao="Fecho", svg=f10(), texto="GRUMVALD",
    fala="No outro dia, o criador vestiu o casaco. E nunca soube quem estava dentro do bolso.",
    imagem="Ele volta para o bolso, a cama dele, e se enrola de lado para dormir, escudo ao lado. De manhã, uma mão enorme levanta o casaco. A luz âmbar diminui até o quadro escurecer. Entra o título GRUMVALD.",
    camera="Push-in lento no rosto dele dormindo, depois fade para preto.",
    tecnica="Brilho âmbar suave no rosto; dedos gigantes na borda do quadro.",
    transicao="Fade para preto de 0,5 s, título discreto no fim.",
    som="O piano resolve e some. Último respiro de calma.",
    atencao="O criador nunca aparece de rosto: só mãos. Título só no último segundo, pequeno e limpo.")

TOTAL = 80
FASE = {"alc": "Gancho", "ret": "Jornada", "mar": "Emoção"}
for s in scenes:
    s["ini"] = (s["n"] - 1) * 8; s["dur"] = 8; s["t"] = f'{s["ini"]} a {s["ini"]+8} s'

# ---------- imagens e página ----------
def _img(path, h):
    im = Image.open(path).convert("RGBA"); r = h / im.size[1]; im = im.resize((int(im.size[0] * r), h)); b = io.BytesIO(); im.save(b, "PNG", optimize=True)
    return "data:image/png;base64," + base64.b64encode(b.getvalue()).decode()
def _webp(nome):
    return "data:image/webp;base64," + base64.b64encode((RAIZ / "design-systems/cfdesigner/assets/layout-storyboard" / nome).read_bytes()).decode()
def _logo():
    im = Image.open(RAIZ / "design-systems/cfdesigner/assets/logos/cfdesigner-horizontal-white.png"); im.thumbnail((320, 320)); b = io.BytesIO(); im.save(b, "PNG", optimize=True)
    return "data:image/png;base64," + base64.b64encode(b.getvalue()).decode()
def _foto():
    im = Image.open(AQUI / "quadros/referencia-grumvald-foto.webp").convert("RGB")
    im = im.crop((300, 0, 1700, 1500)); im.thumbnail((900, 900)); b = io.BytesIO(); im.save(b, "JPEG", quality=88)
    return "data:image/jpeg;base64," + base64.b64encode(b.getvalue()).decode()
IMGS = {"%%IMG01T%%": "01-rastro-luz-transparente.webp", "%%IMG02%%": "02-anel-3d.webp", "%%IMG03%%": "03-esfera-3d.webp", "%%IMG04%%": "04-ouro-liquido.webp", "%%IMG05%%": "05-brilho-4-pontas.webp", "%%IMG06%%": "06-lente-camera.webp", "%%IMG07%%": "07-losango-3d.webp", "%%IMG08%%": "08-papel-rasgado.webp"}

def hl(nome):
    p = nome.rsplit(" ", 1)
    return (esc(p[0]) + " " if len(p) > 1 else "") + f'<mark>{esc(p[-1])}</mark>'
def ficha(s):
    left = s["ini"] / TOTAL * 100; wd = s["dur"] / TOTAL * 100
    bl = "".join(f'<li><b>{a}</b> {esc(s[k])}</li>' for a, k in [("Câmera", "camera"), ("Movimento", "tecnica"), ("Transição", "transicao"), ("Som", "som")])
    qt = f'<span class="qt glass">{esc(s["texto"])}</span>' if s["texto"] else ""
    placa = f'<b class="placa">{esc(s["texto"])}</b>' if s["texto"] else '<b class="placa" style="opacity:.55">sem texto</b>'
    return f'''<article class="ficha {s["fase"]}" id="c{s["n"]}">
<div class="flw"><div class="fl glass dark"><div class="phone"><div class="bez"><div class="q q{s["n"]}">{qt}</div></div></div></div></div>
<div class="fr">
<p class="eyebrow"><span class="ph">{FASE[s["fase"]]}</span> Cena {s["n"]:02d} de 10 <i></i> {esc(s["t"])}</p>
<h3>{hl(s["nome"])}</h3>
<div class="pos" role="img" aria-label="Posição no vídeo: {esc(s["t"])}"><i style="left:{left:.2f}%;width:{wd:.2f}%"></i></div>
<div class="say"><span class="lab">Narração</span><p>“{esc(s["fala"])}”</p></div>
<div class="scr"><span class="lab">Na tela</span>{placa}</div>
<div class="what"><span class="lab">Imagem</span><p>{esc(s["imagem"])}</p></div>
<ul class="dia">{bl}</ul>
<div class="att glass dark"><span class="lab">Atenção</span><p>{esc(s["atencao"])}</p></div>
</div>
</article>'''
def mini(s):
    return f'''<a class="mc" href="#c{s["n"]}"><div class="mb"><div class="bz"><div class="q q{s["n"]}"></div></div></div><div class="mt"><b>{s["n"]:02d}</b><span>{esc(s["nome"])}</span><em>{esc(s["t"])}</em></div><span class="ar" aria-hidden="true">↗</span></a>'''

def quadro_css():
    css = ""
    for s in scenes:
        n = s["n"]; d = AQUI / f"quadros/desenhos/cena-{n:02d}.webp"
        if d.exists():
            uri = "data:image/webp;base64," + base64.b64encode(d.read_bytes()).decode()
        else:
            uri = "data:image/svg+xml;utf8," + urllib.parse.quote(s["svg"])
        css += f'.q{n}{{background-image:url("{uri}")}}'
    return "<style>" + css + "</style>"

page = MODELO.read_text()
def sub(pat, rep, flags=re.S):
    global page
    new, n = re.subn(pat, lambda m: rep, page, count=1, flags=flags)
    assert n == 1, pat
    page = new
sub(r"<title>.*?</title>", "<title>Storyboard Grumvald e o Último Botão</title>")
sub(r'Storyboard · Episódio 05 <i></i>', 'Storyboard · Curta com IA <i></i>')
sub(r'<h1>Qual<br><span class="sc">sou eu\?', '<h1>Grumvald<br><span class="sc">e o botão.')
sub(r'<p class="lead">.*?</p>', '<p class="lead">Um guerreiro do tamanho de uma mão atravessa a oficina do criador, de noite, para salvar um botão. O botão parece pequeno, mas guarda a memória da avó.</p>')
sub(r'<img class="me" src="%%FOTO%%" alt="">', '<img class="me" src="%%FOTO%%" alt="" style="border-radius:26px;height:auto;width:74%;bottom:6%">')
sub(r'<h1>', '<h1 style="font-size:clamp(52px,8vw,112px)">')
sub(r'<div class="selos">.*?</div>', '<div class="selos"><span class="glass">Vertical 9:16</span><span class="glass">~80 s</span><span class="glass">10 clipes de 8 s</span><span class="glass">Grok Imagine</span><span class="glass"><b>CENA 01 · 0–8 S</b> O botão cai</span></div>')
sub(r'<h2 id="h-sobre">.*?</h2>', '<h2 id="h-sobre">Era só um botão.<br>Era <mark>muito mais.</mark></h2>')
sub(r'<p class="sub">Roteiro v3\.1.*?</p>', '<p class="sub">Grumvald, o guerreiro lobo-urso em miniatura, enfrenta uma oficina gigante (montanhas de ferramentas, um gato adormecido, uma poça de cola) para recuperar o último botão do casaco do criador. No forro, ele descobre um bordado da avó. <br><br>Os quadros são desenhados em lápis com aquarela, com a foto ao lado como referência do Grumvald. <br><br><b>Continuidade fixa:</b> sem rabo; um escudo no braço esquerdo; machado no cinto (só vai para a mão na cena 6, para cortar a cola); botão creme de quatro furos com ~40% da altura dele (amarrado nas costas da cena 6 até a costura); percurso: cadeira → chão → almofada do gato → frasco de cola → manga do casaco → peito → bolso.</p>')
sub(r'<p class="eyebrow">As três fases <i></i></p><h2 id="h-fases">.*?</h2><p class="sub">.*?</p>', '<p class="eyebrow">As três fases <i></i></p><h2 id="h-fases">Da corrida à <mark>emoção.</mark></h2><p class="sub">O gancho prende nos primeiros 8 s, a jornada mantém a tensão e o fim entrega o sentimento.</p>')
sub(r'<div class="fcards">.*?</a>\n</div>', '''<div class="fcards">
<a class="fc glass amber" href="#c1"><span class="ic">01</span><h3>Gancho</h3><p>O botão rola para o abismo e o herói corre atrás.</p><small>0–16 s · cenas 1–2</small><span class="go">↗</span></a>
<a class="fc glass" href="#c3"><span class="ic">02</span><h3>Jornada</h3><p>Ferramentas gigantes, o gato que dorme, a cola e a subida.</p><small>16–56 s · cenas 3–7</small><span class="go">↗</span></a>
<a class="fc glass light" href="#c8"><span class="ic">03</span><h3>Emoção</h3><p>O bordado da avó, a costura e o sono no bolso.</p><small>56–80 s · cenas 8–10</small><span class="go">↗</span></a>
</div>''')
sub(r'<span>10 cenas</span><span>27,5 s</span><span>3 fases</span>', '<span>10 cenas</span><span>80 s</span><span>3 fases</span>')
sub(r'<h2 id="h-cenas">.*?</h2>', '<h2 id="h-cenas">Dez cenas, uma <mark>promessa.</mark></h2>')
sub(r'<p class="sub">Marque.*?</p>', '<p class="sub">Narração, imagem, câmera, som e o cuidado de cada cena. Mudanças você pede na conversa.</p>')
sub(r'<ol class="steps">.*?</ol>', '''<ol class="steps">
<li><span class="n">01</span><div><b>Aprovar</b><span>Storyboard, narração e o rosto do Grumvald em cada cena.</span></div></li>
<li><span class="n">02</span><div><b>Gerar as imagens</b><span>Folha do personagem e do cenário primeiro, depois as 10 cenas, usando os prompts já entregues.</span></div></li>
<li><span class="n">03</span><div><b>Animar no Grok</b><span>Um clipe de 8 s por cena, com a imagem da cena como ponto de partida.</span></div></li>
</ol>''')
sub(r'<h2>Aprovou\? Então vamos.*?</h2><p>.*?</p>', '<h2>Aprovou? Então vamos <span class="sc">gerar.</span></h2><p>Com o storyboard fechado, o próximo passo é a folha do Grumvald e o cenário da oficina.</p>')

for k, n in IMGS.items(): page = page.replace(k, _webp(n))
for k, v in {"%%FICHAS%%": "\n".join(ficha(s) for s in scenes), "%%MINIS%%": "\n".join(mini(s) for s in scenes), "%%DEFS%%": quadro_css(), "%%LOGO%%": _logo(), "%%FOTO%%": _foto(), "%%CARD1%%": ""}.items():
    page = page.replace(k, v)
(AQUI / "storyboard.html").write_text(page)
print(len(page))
