#!/usr/bin/env python3
"""Read an ads export (CSV/TSV) and say which ads really won, with honest uncertainty.

  python3 ads_report.py export.csv [--price 29 --cost 9 --fees 0.03 --ship 4 --returns 0.05]
                                   [--sale 2026-11-24:2026-12-01] [--min-purchases 10] [--json out.json]

Only the standard library. Nothing leaves the computer.
"""
import argparse, csv, io, json, random, re, sys
from datetime import date, datetime, timedelta

COLS = {  # canonical name -> patterns, first hit wins
    "name": [r"^ad name", r"^creative", r"назван.*объяв", r"nombre del anuncio", r"^ad$", r"^name$", r"назван"],
    "start": [r"^(reporting )?starts?$", r"start date", r"начало", r"inicio"],
    "end": [r"^(reporting )?ends?$", r"end date", r"окончание|конец", r"fin\b"],
    "day": [r"^day$", r"^date$", r"^день$", r"^d[ií]a$"],
    "spend": [r"amount spent", r"^spend", r"^cost$", r"потрачен|расход", r"importe gastado"],
    "impressions": [r"^impressions", r"^показ", r"^impresiones"],
    "views3": [r"3.?.?second video (plays|views)", r"thruplays?$^", r"3.?сек", r"3 segundos"],
    "clicks": [r"link clicks", r"клик.*ссыл", r"clics en el enlace", r"^clicks"],
    "value": [r"purchases? conversion value", r"conversion value", r"purchase value", r"^revenue", r"ценность", r"valor de"],
    "purchases": [r"^purchases?$", r"^website purchases$", r"^orders$", r"^покупк", r"^compras"],
    "leads": [r"^leads?$", r"messaging conversations", r"^results$", r"^лид", r"^результат"],
    "frequency": [r"^frequency", r"^частота", r"^frecuencia"],
}

def num(x):
    x = re.sub(r"[^\d,.\-]", "", str(x or ""))
    if not x or x in "-.,": return 0.0
    if "," in x and "." in x:
        x = x.replace(",", "") if x.rfind(".") > x.rfind(",") else x.replace(".", "").replace(",", ".")
    elif "," in x:
        x = x.replace(",", "") if re.fullmatch(r"-?\d{1,3}(,\d{3})+", x) else x.replace(",", ".")
    try: return float(x)
    except ValueError: return 0.0

def day(x):
    for f in ("%Y-%m-%d", "%m/%d/%Y", "%d.%m.%Y", "%b %d, %Y", "%Y/%m/%d"):
        try: return datetime.strptime(str(x).strip()[:12].strip(), f).date()
        except ValueError: pass
    return None

def read(path):
    raw = open(path, "rb").read()
    for enc in ("utf-8-sig", "utf-16", "cp1251", "latin-1"):
        try: text = raw.decode(enc); break
        except (UnicodeDecodeError, UnicodeError): continue
    head = text.splitlines()[0]
    delim = max(",;\t", key=head.count)
    rows = list(csv.DictReader(io.StringIO(text), delimiter=delim))
    if not rows: sys.exit("The file has no rows.")
    found, used = {}, set()
    for key, pats in COLS.items():
        for p in pats:
            hit = next((h for h in rows[0] if h and h not in used and re.search(p, h.strip().lower())), None)
            if hit: found[key] = hit; used.add(hit); break
    for must in ("name", "spend", "impressions"):
        if must not in found:
            sys.exit(f"Can't find the '{must}' column. Headers: {list(rows[0])}. Ask the user which one it is.")
    cur = next((m.group(1) for h in rows[0] if h for m in [re.search(r"\(([A-Z]{3})\)", h)] if m), "")
    return rows, found, cur

def pct(a, b): return a / b if b else None

def main():
    a = argparse.ArgumentParser()
    a.add_argument("file"); a.add_argument("--price", type=float); a.add_argument("--cost", type=float, default=0)
    a.add_argument("--fees", type=float, default=0, help="share of the price, 0.03 = 3%%")
    a.add_argument("--ship", type=float, default=0); a.add_argument("--returns", type=float, default=0)
    a.add_argument("--sale", action="append", default=[], help="YYYY-MM-DD:YYYY-MM-DD, repeatable")
    a.add_argument("--min-purchases", type=int, default=10); a.add_argument("--json")
    o = a.parse_args()
    rows, c, cur = read(o.file)
    notes, ads = [], {}
    goal = "purchases" if "purchases" in c else "leads" if "leads" in c else None
    if not goal: notes.append("No purchases or leads column: only the opening and the clicks can be judged.")
    for r in rows:
        n = (r[c["name"]] or "").strip()
        if not n or re.match(r"(?i)^(total|итого|results? from)", n): continue
        d = ads.setdefault(n, dict(name=n, spend=0, impressions=0, views3=0, clicks=0, results=0, value=0, days=[], start=None, end=None))
        g = lambda k: num(r[c[k]]) if k in c else 0
        for k in ("spend", "impressions", "views3", "clicks", "value"): d[k] += g(k)
        res = g(goal) if goal else 0; d["results"] += res
        if "day" in c and day(r[c["day"]]): d["days"].append((day(r[c["day"]]), g("impressions"), g("views3"), g("spend"), res))
        s = day(r[c["start"]]) if "start" in c else None; e = day(r[c["end"]]) if "end" in c else None
        if s: d["start"] = min(filter(None, (d["start"], s)))
        if e: d["end"] = max(filter(None, (d["end"], e)))
    ads = [d for d in ads.values() if d["impressions"] or d["spend"]]
    if not ads: sys.exit("No ads with spend or impressions.")
    be = None
    if o.price:
        be = (o.price * (1 - o.fees) - o.cost - o.ship) * (1 - o.returns) - o.ship * o.returns
        if be <= 0: notes.append("After costs nothing is left from an order, so paid ads can't pay off at this price.")
    rnd = random.Random(7); N = 20000
    sales = [(day(x.split(":")[0]), day(x.split(":")[1])) for x in o.sale]
    ys = {x.year for d in ads for x in (d["start"], d["end"]) if x}
    for y in ys:  # Black Friday to Cyber Monday lifts every shop, also when nobody mentions it
        first = date(y, 11, 1); th = first + timedelta((3 - first.weekday()) % 7 + 21)
        sales.append((th - timedelta(3), th + timedelta(5)))
    def in_sale(d):
        if not (d["start"] and d["end"]): return False
        n = (d["end"] - d["start"]).days + 1
        return any(((min(e, d["end"]) - max(s, d["start"])).days + 1) / n >= .5 for s, e in sales)
    sale_names = {d["name"] for d in ads if in_sale(d)}
    ranked = [d for d in ads if goal and d["spend"] > 0 and d["results"] >= 3]
    draws = {d["name"]: [rnd.gammavariate(d["results"] + .5, 1) / d["spend"] for _ in range(N)] for d in ranked}
    normal = [d["name"] for d in ranked if not in_sale(d)]  # sale weeks don't compete with normal weeks
    for d in ads:
        sp, im, re_ = d["spend"], d["impressions"], d["results"]
        d["hook"], d["ctr"], d["click_to_result"] = pct(d["views3"], im), pct(d["clicks"], im), pct(re_, d["clicks"])
        d["cost_per_result"], d["roas"] = pct(sp, re_), pct(d["value"], sp)
        x = sorted(draws.get(d["name"], []))
        d["cpr_range"] = [round(1 / x[int(N * .95)], 2), round(1 / x[int(N * .05)], 2)] if x else None
        d["chance_best"] = round(sum(all(draws[d["name"]][i] >= draws[k][i] for k in normal) for i in range(N)) / N, 2) if d["name"] in normal and len(normal) > 1 else None
        d["chance_pays_off"] = round(sum(1 / v <= be for v in draws[d["name"]]) / N, 2) if x and be and be > 0 else None
        f = d["flags"] = []
        if im < 1000: f.append("under 1,000 impressions: no conclusion")
        if d["start"] and d["end"]:
            n = (d["end"] - d["start"]).days + 1
            if n < 14: f.append(f"ran only {n} days")
            if not in_sale(d) and any(s <= d["end"] and e >= d["start"] for s, e in sales): f.append("its last days or first days fall into a sale week (Black Friday), so its numbers are a little too good for a normal week")
            if in_sale(d): f.append("ran mostly in a sale week (Black Friday or a date you gave): don't compare it with normal weeks")
        if goal and d["clicks"] >= 100 and re_ == 0: f.append("many clicks and no results: check tracking and the page first")
        if len(d["days"]) >= 14:
            z = sorted(d["days"]); h = len(z) // 2
            rate = lambda p: pct(sum(q[2] for q in p), sum(q[1] for q in p)) or 0
            r1, r2 = rate(z[:h]), rate(z[h:])
            if r1 and r2 < r1 * .8: f.append(f"getting tired: hook rate fell from {r1:.1%} to {r2:.1%}")
        if not goal: v = "opening only"
        elif im < 1000: v = "not tested"
        elif be and be > 0 and re_ * be < sp and (d["chance_pays_off"] if d["chance_pays_off"] is not None else (0 if sp >= 2 * be else 1)) < .2: v = "loses money"
        elif re_ < o.min_purchases: v = "early sign"
        elif be and be > 0 and d["cost_per_result"] and d["cost_per_result"] > be: v = "costs more than it earns so far"
        elif in_sale(d): v = "sale result"
        elif d["chance_pays_off"] is not None and d["chance_pays_off"] < .8: v = "not clear yet"
        elif be is None: v = "enough orders, margin unknown"
        else: v = "solid"
        d["verdict"] = v
        d["start"], d["end"] = str(d["start"] or ""), str(d["end"] or ""); d.pop("days")
    ads.sort(key=lambda d: -d["spend"])
    tot = {k: sum(d[k] for d in ads) for k in ("spend", "impressions", "views3", "clicks", "results", "value")}
    solid = [d for d in ads if d["verdict"] == "solid"]
    if goal and tot["results"] == 0 and tot["clicks"] > 100: notes.insert(0, "Clicks but zero results in the whole file. Tracking may be broken. Fix that before judging any ad.")
    if len(ads) > 1 and ads[0]["spend"] / tot["spend"] > .6: notes.append(f"{ads[0]['spend']/tot['spend']:.0%} of the money went to one ad, so the others are barely tested.")
    if "views3" not in c: notes.append("No 3-second plays column: ask for it, the opening can't be judged without it.")
    last = max((d["end"] for d in ads if d["end"]), default="")
    if "day" not in c: notes.append("One total per ad: this file can't show when results changed or whether an ad got tired. Ask for the same export broken down by day.")
    if last and (date.today() - date.fromisoformat(last)).days > 14: notes.insert(0, f"The file ends on {last}, {(date.today() - date.fromisoformat(last)).days} days ago. If no ads ran after that, this alone can explain falling sales. Ask what is running now, and check if the season has changed.")
    p = lambda v, d=1: "—" if v is None else f"{v:.{d}%}"
    m = lambda v: "—" if v is None else f"{v:,.2f}"
    word = {"purchases": "purchase", "leads": "lead"}.get(goal, "result")
    print(f"# Ads report\n\nAds: {len(ads)} · spent {tot['spend']:,.0f} {cur} · {word}s {tot['results']:.0f} · cost per {word} {m(pct(tot['spend'], tot['results']))} · ROAS {m(pct(tot['value'], tot['spend'])) if tot['value'] else '—'}")
    if be is not None: print(f"\nBreak-even: an order leaves {be:.2f} {cur} before ads, so that is the most you can pay for one {word}." + (f" Break-even ROAS {o.price/be:.2f}." if be > 0 else ""))
    print(f"\n| Ad | Spend | Per 1,000 views | Hook rate | Click rate | {word.capitalize()}s | Cost per {word} | Likely range | ROAS | Chance it's the cheapest | Verdict |\n|---|---|---|---|---|---|---|---|---|---|---|")
    for d in ads:
        rg = "—" if not d["cpr_range"] else f"{d['cpr_range'][0]:.2f} to {d['cpr_range'][1]:.2f}"
        print(f"| {d['name']} | {d['spend']:,.0f} | {m(pct(d['spend'] * 1000, d['impressions']))} | {p(d['hook'])} | {p(d['ctr'],2)} | {d['results']:.0f} | {m(d['cost_per_result'])} | {rg} | {m(d['roas']) if d['value'] else '—'} | {p(d['chance_best'],0)} | {d['verdict']} |")
    if be and be > 0 and goal:
        print("\n**Money and the page**\n\n| Ad | Left after product and ads | Clicks that buy | Needed to break even | Where the problem is |\n|---|---|---|---|---|")
        for d in ads:
            if d["impressions"] < 1000 or not d["clicks"]: continue
            need = d["spend"] / d["clicks"] / be; have = d["click_to_result"] or 0
            sure = d["clicks"] >= 200
            others = [e["ctr"] for e in ads if e is not d and e["impressions"] >= 1000 and e["ctr"]]
            weakclick = others and d["ctr"] and d["ctr"] < .7 * max(others)
            where = "pays off" if have >= need else ("not enough clicks to say" if not sure else ("the video brings few clicks, and the page sells to too few" if weakclick else "after the click: page, price, delivery or trust"))
            print(f"| {d['name']} | {d['results']*be-d['spend']:,.0f} | {have:.1%} | {need:.1%} | {where} |")
        print(f"\nAll ads together: {tot['results']*be-tot['spend']:,.0f} {cur} after product and ads" + (", the ones with under 1,000 impressions included" if any(d["impressions"] < 1000 for d in ads) else "") + ".")
    fl = [(d["name"], x) for d in ads for x in d["flags"]]
    if fl: print("\n**Watch out**"); [print(f"- {n}: {x}") for n, x in fl]
    if notes: print("\n**Notes**"); [print("- " + x) for x in notes]
    big = [d for d in ads if d["impressions"] >= 1000 and d["hook"] is not None]
    if len(big) > 1:
        h = max(big, key=lambda d: d["hook"]); print(f"\nBest opening: {h['name']} ({p(h['hook'])})")
    print(f"Best proven ad: {min(solid, key=lambda d: d['cost_per_result'])['name']}" if solid else "Best proven ad: none yet" if be is not None else "Best proven ad: can't be said without the price and the cost of one item. Ask for both.")
    if not solid:
        c2 = [d for d in ads if d["results"] >= o.min_purchases and d["name"] not in sale_names]
        if c2: b = min(c2, key=lambda d: d["cost_per_result"]); print(f"Lowest cost so far: {b['name']} ({m(b['cost_per_result'])} per {word})" + (". Whether it earns or loses money is unknown" if be is None else f", but that's above break-even {m(be)}, so it isn't a winner" if be and b['cost_per_result'] > be else ". Not proven yet"))
    print("\nThe likely range covers 90% of the cases the numbers allow. It says nothing about why an ad worked.")
    if o.json: json.dump(dict(total=tot, break_even=be, currency=cur, ads=ads, notes=notes), open(o.json, "w"), ensure_ascii=False, indent=1)

if __name__ == "__main__": main()
