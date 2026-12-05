# Gera mapa.json. Baixar antes geojs-{41,42,43}-mun.json de github.com/tbrugz/geodata-br (malha do IBGE)
# como m41.json, m42.json, m43.json na pasta atual. Precisa de shapely. Para outro lugar, troque os códigos.
import json, math
from shapely.geometry import shape
from shapely.ops import unary_union
k=math.cos(math.radians(27.5)); E=400.0  # pixels por grau
def xy(lon,lat): return ((lon*k+48.9*k)*E+540, (-lat-27.4)*E+960)
def path(g,tol):
    g=g.simplify(tol)
    polys=getattr(g,'geoms',[g]); d=''
    for p in polys:
        if p.area<0.0006: continue
        pts=[xy(*c[:2]) for c in p.exterior.coords]
        d+='M'+'L'.join(f'{x:.1f},{y:.1f}' for x,y in pts)+'Z'
    return d
out={}
for uf,n in (('42','sc'),('41','pr'),('43','rs')):
    f=json.load(open(f'm{uf}.json',encoding='utf-8',errors='replace'))['features']
    gs=[shape(x['geometry']).buffer(0) for x in f]
    out[n]=path(unary_union([g.buffer(0.004) for g in gs]).buffer(-0.004),0.006)
    if uf=='42':
        out['municipios']=''.join(path(g,0.006) for g in gs)
        fl=[g for g,x in zip(gs,f) if x['properties']['id']=='4205407'][0]
        out['floripa']=path(fl,0.0015)
        c=max(getattr(fl,'geoms',[fl]),key=lambda p:p.area).centroid
        out['pino']=xy(c.x,c.y); u=unary_union(gs).centroid; out['centro']=xy(u.x,u.y)
json.dump(out,open('mapa.json','w'))
print(out['pino'],out['centro'],{k:len(v) for k,v in out.items() if isinstance(v,str)})
