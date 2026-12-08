"""Gera estradas.ts: rodovias de SC (Natural Earth 10m roads, domínio público) recortadas pelo contorno do estado,
projetadas em pixels (mesma projeção de gerar_dados.py), cada trecho orientado a partir do ponto mais perto de Florianópolis.
Entradas: /tmp/ne_roads.geojson (github.com/nvkelso/natural-earth-vector, geojson/ne_10m_roads.geojson) e /tmp/sc.json."""
import json, math
from shapely.geometry import shape, LineString
LON0, LAT0, K = -53.84, -25.95, 262.0
C = math.cos(math.radians(27.6)); OX, OY = 130, 110
P = lambda lon, lat: (OX + (lon - LON0) * C * K, OY + (LAT0 - lat) * K)
sc = shape(json.load(open('/tmp/sc.json'))['features'][0]['geometry']).buffer(0)
g = json.load(open('/tmp/ne_roads.geojson'))
fx, fy = P(-48.5195, -27.5857)
segs = []
for f in g['features']:
    geom = f['geometry']
    lines = geom['coordinates'] if geom['type'] == 'MultiLineString' else [geom['coordinates']]
    for l in lines:
        if not any(-53.9 < x < -48.3 and -29.4 < y < -25.9 for x, y in l): continue
        inter = LineString(l).intersection(sc)
        parts = [inter] if inter.geom_type == 'LineString' else [x for x in getattr(inter, 'geoms', []) if x.geom_type == 'LineString']
        for q in parts:
            if q.length < 0.08: continue
            pts = [P(x, y) for x, y in q.coords]
            if math.hypot(pts[-1][0]-fx, pts[-1][1]-fy) < math.hypot(pts[0][0]-fx, pts[0][1]-fy): pts.reverse()
            ln = sum(math.hypot(pts[i+1][0]-pts[i][0], pts[i+1][1]-pts[i][1]) for i in range(len(pts)-1))
            segs.append((math.hypot(pts[0][0]-fx, pts[0][1]-fy), ln, pts))
segs.sort()
out = 'export type Estrada = { d: string; len: number; dist: number };\nexport const ESTRADAS: Estrada[] = [\n'
for dist, ln, pts in segs:
    d = 'M' + 'L'.join(f'{x:.1f} {y:.1f}' for x, y in pts)
    out += f'  {{ d: "{d}", len: {ln:.0f}, dist: {dist:.0f} }},\n'
out += '];\n'
open('estradas.ts', 'w').write(out)
print(len(segs), max(s[0] for s in segs))
