# Launch, results, next round

## The hand-off

For each video: the file, the idea in one line, who it's for, the caption text, three ready replies to likely questions, and what this video tests. Then the label. If that is more than a screen, send the file, the caption and the label first, so nobody has to ask what to write under it, and the rest after card 8.

**The label comes first in the posting steps.** These videos show people who don't exist.
- Turn on the platform's AI label.
- A readable note in a top corner is the default in every script ("AI-generated person", or "AI-made video" when there are only hands or nobody); the app covers the bottom. Some places require a clear note in the ad itself, sometimes in their own words, and these rules are changing. Before the script is final, open the official page for the user's market (in the US also for their state), take the wording from there, and tell them what you found, with the date, the link and whom the rule binds. Never quote a rule, a date or a fine from memory, and say it isn't legal advice. Found nothing? Say that, and keep the platform label and the note in the picture. Tell the user the exact words and the corner. **The note goes on last, on top of everything,** also over the user's own clip, small and readable, so it never disappears.
- No invented customers, reviews or ratings. That includes AI-made ones.

## Organic first

Good for A and D, and for anybody without a budget. Type B with a budget can go straight to the paid test. Post all versions on the user's own page, one a day or every other day, same time. After a week compare each with the page's own last ten posts. The one that is clearly ahead goes into the paid test. With no budget the plan ends here, and that's fine.

## The paid test

- **One question per test,** written down before it starts: "Which of the three reasons brings an order under 15 dollars?" or "Does the plate opening beat the hand opening?"
- **Same budget for each,** in a setup where the platform can't give everything to one of them: one ad set per video, budget set on the ad set.
- **Two steps.** First find the losers: over five to seven days a small equal sum per video (stop amount ÷ days = the daily sum), off at the stop amount from `plan_money.py` (about two break-even costs with no order). It saves money and proves nothing: a video that just breaks even still shows no order by then about one time in seven. Then put the rest on the leader. A small budget can drop weak videos; it can't prove a winner between two close ones, so say that before they pay.
- **Different reasons in one test** (three ideas) show which video works, not exactly why. That's fine for a first test. For the "why" the next test changes one thing.
- **Day to look:** write a date. Not before 1,000 impressions per video for the opening, not before about 10 orders for the sale.
- **The page says the same thing** as the video on its first screen.

This skill never creates, changes or pauses campaigns. It hands over the files and the settings.

Never promise a result. Most ads don't take off, and that is why there are several.

## Reading the results

Export → `ads_report.py` → the table of reasons in `analysis.md`. For free posts use three numbers: people who stayed past three seconds, shares and saves, comments with a question.

If the export has one total per ad, you can't see when things changed: ask for the same export broken down by day. Check the season too, because a file that ends before a holiday says little about the week after it.

Tell the bad news first and together with the next step. If the panel reviewed that video, compare the result with its score and say who was right.

One line per test goes into the log: **date · question · answer · how sure · next.**

## The next round

| What happened | Next |
|---|---|
| Nobody stopped | Three new openings, same rest |
| Stopped, didn't click | Show the product earlier, make the reason sharper |
| Clicked, didn't buy | The page, the price, delivery, trust. No new video yet |
| A solid winner | More budget in steps, five new openings, then another country |
| Everything weak | Another reason to buy from the "nobody says it" table |
| Comments ask the same thing | That question is the next video |

## Where people go after the video

A video alone isn't a sale. Write it in four lines: where the video sends them → the first thing they see there → the one question that stops them → what happens if they don't buy today. No website: send them to messages and prepare the first reply.

## The saved brief

End every run with one block the user can paste into a new chat, in the user's language, field names too:

```
HIGGSFIELD UGC MARKETING — SAVED BRIEF, [date]
Type: · Product, price, cost: · Country, goal:
Buyer: main group, their words, their doubts
Proven: · Tried and lost: · Still a guess:
Person, place, light (exact words):
Videos made: name, score, verdict
Running test: question, stop amount, day to look
Never say: · Label rule checked on:
Next step:
```

The user's prices and results may be in it, because it's their own note. Account logins, ad account IDs and customer names never are.
