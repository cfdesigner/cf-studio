"""Gera dados.ts: contorno de SC projetado em pixels (1920x1080) e posições das estações.
Contorno: GeoJSON de SC (geodata-br-states, IBGE), simplificado. Coordenadas das estações: aproximadas (município)."""
import json, math
g = json.load(open('/tmp/sc.json'))
polys = g['features'][0]['geometry']['coordinates']
LON0, LON1, LAT0, LAT1 = -53.84, -48.33, -25.95, -29.36
K = 262.0               # pixels por grau de latitude
C = math.cos(math.radians(27.6))
OX, OY = 130, 110       # canto superior esquerdo do mapa
def P(lon, lat): return (OX + (lon - LON0) * C * K, OY + (LAT0 - lat) * K)

def simplifica(pts, tol=0.6):
    # Douglas-Peucker simples em pixels
    if len(pts) < 3: return pts
    a, b = pts[0], pts[-1]
    dx, dy = b[0]-a[0], b[1]-a[1]; n = math.hypot(dx, dy) or 1e-9
    dmax, idx = 0, 0
    for i in range(1, len(pts)-1):
        d = abs(dy*pts[i][0] - dx*pts[i][1] + b[0]*a[1] - b[1]*a[0]) / n
        if d > dmax: dmax, idx = d, i
    if dmax > tol:
        return simplifica(pts[:idx+1], tol)[:-1] + simplifica(pts[idx:], tol)
    return [a, b]

d = ''
for poly in polys:
    ring = [P(*p) for p in poly[0]]
    m = len(ring)//2
    ring = simplifica(ring[:m+1])[:-1] + simplifica(ring[m:])
    d += 'M' + 'L'.join(f'{x:.1f} {y:.1f}' for x, y in ring) + 'Z'

# nome, município, lat, lon, ordem de entrada (preenchido abaixo)
E_ = [
 ("Celesc", "Florianópolis", -27.5857, -48.4995),
 ("UFSC", "Florianópolis", -27.6008, -48.5190),
 ("Supermercado Bistek", "Florianópolis", -27.5990, -48.5440),
 ("Posto Ilha Bela", "Florianópolis", -27.5900, -48.5900),
 ("Square Corporate", "Florianópolis", -27.5890, -48.5035),
 ("Shopping Itaguaçu", "São José", -27.5990, -48.6380),
 ("Supermercado Bistek", "Balneário Camboriú", -26.9900, -48.6350),
 ("Posto Toniá", "Alfredo Wagner", -27.7000, -49.3300),
 ("Auto Posto Cabeçudas", "Laguna", -28.4800, -48.7700),
 ("Farol Shopping", "Tubarão", -28.4750, -49.0060),
 ("Posto Sinuelo Sul", "Araquari", -26.3714, -48.7186),
 ("Posto Agricopel (Mime)", "Jaraguá do Sul", -26.4850, -49.0670),
 ("Metropolitan Business Center", "Criciúma", -28.6775, -49.3697),
 ("Posto São Marcos", "Nova Veneza", -28.6350, -49.5040),
 ("Posto Petrosimon", "Maracajá", -28.8490, -49.4620),
 ("Supermercado Germânia", "São Bento do Sul", -26.2500, -49.3830),
 ("Posto Peruzzo", "Lages", -27.8160, -50.3260),
 ("Gaboardi Park Hotel", "Curitibanos", -27.2830, -50.5840),
 ("Coopercampos", "Campos Novos", -27.4020, -51.2250),
 ("Auto Posto Planeta", "Treze Tílias", -27.0050, -51.4000),
 ("Prefeitura Municipal", "Joaçaba", -27.1740, -51.5040),
 ("Caitá Supermercado", "Concórdia", -27.2340, -52.0270),
 ("Bonno Atacado e Varejo", "São Miguel do Oeste", -26.7240, -53.5180),
]
fx, fy = P(-48.5195, -27.5857)
rows = []
for nome, mun, lat, lon in E_:
    x, y = P(lon, lat)
    rows.append((math.hypot(x-fx, y-fy), nome, mun, x, y))
rows.sort()  # entram do litoral de Florianópolis para fora (a rede se expande)
out = 'export const CONTORNO_SC = "%s";\n' % d
out += 'export type Estacao = { nome: string; mun: string; x: number; y: number };\n'
out += 'export const ESTACOES: Estacao[] = [\n'
for _, nome, mun, x, y in rows:
    out += f'  {{ nome: {json.dumps(nome, ensure_ascii=False)}, mun: {json.dumps(mun, ensure_ascii=False)}, x: {x:.0f}, y: {y:.0f} }},\n'
out += '];\n'
open('dados.ts', 'w').write(out)
for i, r in enumerate(rows): print(i, r[1], '|', r[2], round(r[3]), round(r[4]))
print(len(d))
