#!/usr/bin/env python3
"""Money plan for a test: what one order leaves, what a test costs, when to stop, what the budget can tell you.

  python3 plan_money.py --price 29 --cost 9 [--fees 0.03 --ship 4 --returns 0.05] [--worth 180]
         --videos 3 --seconds 15 --credits-per-second N [--takes 2.5]
         [--plan-price P --plan-credits C] [--budget 150]

--credits-per-second  from the connector's cost estimate; leave it out while the price is unknown
--worth  what one booking brings on average AFTER costs, return visits included (trial class, first visit, subscription)
"""
import argparse, math
a = argparse.ArgumentParser()
for n, d in (("price", None), ("cost", None), ("fees", 0), ("ship", 0), ("returns", 0), ("worth", None), ("seconds", 15), ("credits-per-second", None), ("takes", 2.5), ("usd-per-credit", None), ("plan-price", None), ("plan-credits", None), ("budget", None)):
    a.add_argument("--" + n, type=float, default=d)
a.add_argument("--videos", type=int, default=3)
o = a.parse_args()
per = o.usd_per_credit or (o.plan_price / o.plan_credits if o.plan_price and o.plan_credits else None)
rate = o.credits_per_second; one = o.videos * o.seconds * (rate or 0); allc = one * o.takes
print("# Money plan\n")
if not rate: print("- The price in credits is unknown. Ask the connector for the cost of one video, then run this again with --credits-per-second.")
else: print(f"- Making {o.videos} video(s) of {o.seconds:g} s: {one:g} credits for one take each, about {math.ceil(allc)} with retakes ({o.takes:g} takes per good clip)" + (f". In money about {one*per:,.2f} to {allc*per:,.2f}" if per else ""))
if o.plan_price and rate: print(f"- The plan is paid as a whole: {o.plan_price:g}" + (f" for {o.plan_credits:g} credits, enough for about {int(o.plan_credits // (allc / o.videos))} videos like this with retakes." if o.plan_credits else "."))
left = o.worth
if left is None and o.price:
    if o.cost is None: print("- The cost of one item is unknown, so the numbers below are too high. Take the cost off as soon as you know it.")
    left = (o.price * (1 - o.fees) - (o.cost or 0) - o.ship) * (1 - o.returns) - o.ship * o.returns
if left is not None and left <= 0:
    print("- One order leaves nothing after costs. Paid ads can't pay off at this price: raise the price, sell a set, or stay with free posts.")
elif left is not None:
    stop = 2 * left; what = "booking" if o.worth else "order"
    print(f"- One {what} leaves {left:.2f} before ads. That is the most you can pay for one and not lose money" + (f" (break-even ROAS {o.price/left:.2f})." if o.price and not o.worth else "."))
    if not o.ship and not o.worth: print("  This counts shipping only if it was already in the cost.")
    print(f"- Stop rule: switch a video off after {stop:.2f} spent with no {what}.")
    proof = 10 * left
    if o.budget is not None:
        n = int(o.budget // stop)
        if n < 1: print(f"- {o.budget:g} is less than one stop amount, so it can't test even one video. Post for free first, then put all of it on the one that does best.")
        else:
            print(f"- {o.budget:g} covers the stop amount of {n} video{'s' if n > 1 else ''}" + (f", not all {o.videos}. Post all of them for free first and pay only for the one that does best." if n < o.videos else "." if n == o.videos else f". With {o.videos} in the test, what is left goes to the leader."))
            if o.budget < proof * min(n, o.videos): print(f"- It is not enough to prove a winner. That takes about 10 {what}s per video: up to {proof:.0f} of ad money per video at the break-even cost.")
    else: print(f"- Finding the weak ones among {o.videos} video(s) needs up to {stop*o.videos:.2f} of ad budget. Proving a winner takes about 10 {what}s per video.")
print("\nThis is arithmetic from the numbers you gave. It is not a forecast.")
