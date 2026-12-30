# The analysis

Five questions, in this order. Each answer has to change something in the videos. If a finding changes nothing, leave it out.

1. Who buys this, and what makes them start looking?
2. What did the user's own ads and sales already prove?
3. What works in ads for this type of product?
4. What is nobody saying?
5. What can this business afford to test?

## The labels

People mix up "a lot of views" and "it sells", and that is how money gets lost. Every finding carries one label:

| Label | Means |
|---|---|
| **Sales data** | The user's own account or shop, or a published benchmark that counts sales (add "vendor report": other people's shops, not theirs) |
| **Kept running** | A dated source shows the ad was paid for 30 days or longer, or a benchmark ranks ads by spend, run time or reach |
| **Views** | It got attention. Nobody outside the brand knows if it sold |
| **Buyers' words** | Reviews, questions, comments and surveys of people who bought or wanted to; for type D, owners about their own marketing |
| **Opinion** | Articles, experts, a page's own summary of its reviews, an agency's own case |
| **Seen at others** | A price, an offer or an ad on another seller's public page |
| **You told me** | The user's own word, not checked |
| **Guess** | Your own conclusion. Say what would prove it wrong |

A stronger label wins when two findings disagree. Never fill a gap from memory; "I couldn't find this" is a useful answer.

## The research agents

If the client can run subagents, start the first three at the same time. If not, do the jobs one after another and finish the notes for each before starting the next. Give each one the product card and only its own job. Account numbers go to the Account agent and to nobody else.

**Product card:** what it is and how it works · price · what the user confirmed as true · country · goal · sold before or not. For type D the product is the user's video service, the buyer is the business, and the thing in the sample (a coffee, a candle) only has to look good and be honest.

Each returns up to ten findings, `finding · label · number and date if any · link`, and a list of what it couldn't find.

### Audience agent

Read reviews, questions, forum threads and comments about this **type** of product. Reviews with two to four stars say the most: these people wanted it to work.

Sort what you read into this table. Count how many separate people said each thing, because a loud single comment isn't a pattern.

| What happened just before they went looking | What they tried earlier | What annoys them | What makes them hesitate | Their own words | How many |
|---|---|---|---|---|---|

Then:
- Name groups by their **reason** ("sick of greasy counters"), not by age. Age and gender come last.
- Score each group from 1 to 5: how strong the reason is, how often it comes up, how easily a camera can show it, whether they can pay this price. Add up the scores and show them with the number of people behind them. Orders in their own data count as people. Fewer than ten people behind a group: no scores, only "early sign, 3 people", or "early sign, as you told me" when the owner retells it. A score on three quotes looks like knowledge and isn't.
- A group with a score leads over an early sign, unless the user's own customers say otherwise. Then the owner's word leads, and the screen says so.
- Say who pays and who uses it when they're different people.
- Say how much they already know: only the problem, that solutions exist, or this product. It decides the first line of the video.
- Quotes are 15 words or shorter, word for word, with a link. Never write one yourself.

### Ad research agent

Go from the strongest proof to the weakest: benchmarks based on real ad spend → case studies with numbers → ads the user sends → open pages, with short videos that beat their account's average first. A vendor's report is a vendor's report; say so.

Public libraries (Meta Ad Library, TikTok Top Ads) are for the user to open by hand. Tell them what to search for and what to send you: a link or a screenshot that shows the start date. Never open them with automation, and never wait for them: the plan has to work without.

For each video fill in one row:

| First two seconds | Reason to buy | Length | When the product shows up | How it's proven | How it ends | Label | Link |
|---|---|---|---|---|---|---|---|

Look **across** the rows. A pattern needs at least three examples, otherwise it was "seen once or twice". If open pages gave you no real ads, say "I saw no ads of this type" and lean on the buyers' words; don't fill the table with advice from articles. Also write down the openings everybody uses: those are worn out.

### Account agent

Only with an account or an export. `references/meta-account.md` explains the connection. For a CSV run:

`python3 scripts/ads_report.py export.csv --price 29 --cost 9 [--fees 0.03 --ship 4 --returns 0.05 --sale 2026-11-24:2026-12-01]`

It joins repeated ads, works out rates, says how much each ad lost or earned and whether the page or the video is the problem, gives the likely range of the cost per order, the chance that an ad is really the best one, and flags sale weeks, tired ads and tiny samples. Use its verdict words as they are. **Without the price and the cost it can't tell a winner from a loser**, so the first answer is "cheapest so far", and you ask for both numbers in the same message. If Python isn't available, do the same sums by hand and skip the chances.

Explain **why** with the pattern of the numbers, and call it a guess:

| Opening (hook rate) | Clicks | Sales | Likely reason | What to make |
|---|---|---|---|---|
| Low | – | – | The first seconds don't stop anyone | New openings, same rest |
| High | Low | – | The opening attracts the wrong people, or the middle is slow | Tie the opening to the product, show it earlier |
| High | High | Low | Price, page, delivery or trust | Fix the page first; a video won't solve this |
| Low | High | High | A strong message with a weak opening | The best chance: new openings on this ad |
| Falls over time | Falls | Falls | People have seen it enough | New openings, keep the idea |
| All ads fall together | | | Season, stock, tracking | Not a video problem |

### Fact-check agent

Runs last and gets the findings without the others' conclusions, so it doesn't inherit their opinion. It opens every link behind a number or a quote, finds the exact words or the number in the page's own text (a page reader can make them up), reads what the page itself concludes, and writes down what in it speaks against the finding. A quote from a complaint about something else, or a source whose own reason is a different one, goes out: read the sentences before and after it. So does one that is true for another kind of product and not for this one. For a law: whom it binds (the advertiser, the platform, the maker of the tool). It corrects the labels, removes what doesn't hold and lists what it removed. A page that won't open: the finding stays only without the quote and the number, with its link, marked "seen in search results, page didn't open", and nothing important rests on it.

## What nobody is saying

Put the reasons to buy in rows, and in columns: how often buyers mention it · how many of the ads you saw use it. The best place for a new brand is a reason buyers mention often and ads rarely use. Show the best row and how many ads you saw. Saw fewer than five? Then say "this could be yours, I haven't seen enough ads to be sure". Saw none? Take it from the buyers' words alone, check that no page you link already says it, and say so. It's always a reason to buy the product, never something about how the video is made.

## The page after the click

When clicks are fine and orders aren't, or the script says "after the click", ask for the link and open the page if it's public (if it won't open, ask for a phone screenshot of the first screen). Check it like a buyer who just tapped the ad, on a phone: does the first screen show the same thing as the video · price and delivery before the button · the main doubt answered in one line · a real photo of it in use · one clear button. Give at most three fixes, the biggest first, as ready text. If the user has no time for the page now, make the videos anyway and tell them what to expect.

## Money

Run `python3 scripts/plan_money.py` with the price, the cost, the number and length of videos, and the budget. For a trial class, a first visit or a subscription add `--worth`, what a new customer brings on average, because the first payment isn't the whole value; if they don't know, ask how many out of ten stay. Always count what is **left after costs**, not the price: what the first visit leaves + the share who come back × what the next visit or month leaves. Example: a visit leaves 20, half come back once → 30. Count more visits only if they know how long people stay. A cost they don't know: use the price and say the number is too high by that cost. It gives the most they can pay for one order, a stop amount per video, and what the budget can and can't tell them. If an order leaves nothing after costs, say it before any video gets made.

## The research screen

At most 250 words, in this order. Links go behind the words. Keep the whole research, and show it when they type "details". When little came back, make the screen shorter instead of filling it, and say on top that it's thin. Something you found speaks against the whole plan? It goes on the screen too. Leave out a point you have nothing for, except "What nobody says": there give a guess from the buyers' words. **Every finding ends with its label, and one from outside has its link behind a word of it.** No link, no line. If review pages and forums don't open, ask the user once to paste two or three real messages from buyers, without names or contacts, and go on with what you have. A friend of the user who liked it isn't a buyer: say "one friend", not "your customers".

1. **Who it's for.** (Type D: the businesses. Say it when a finding is about their guests.) The main group and a backup, each with its score out of 20 (an order count doesn't replace it) or "early sign, N people", and a real quote where you have one about this kind of thing. A quote about something else is weaker than none.
2. **What your ads say** (if there are any, and only what they haven't seen from you yet). The table from the script, then the best, the worst and what to repeat.
3. **What works.** Up to three patterns with labels; for type D say if each is about the owner or the guest.
4. **What nobody says.** One reason this product could own. **Before you post:** the rules that touch this video, one sentence and a link each: the claim, the AI note, the language ads must be in. Don't explain them again under the script.
5. **What you can afford.** The most per order with its sum in one line ("3,500 + half of 3,500"), the stop amount, how many videos the budget can test, and that this can't prove a winner when it can't.
6. **How sure I am.** One line: what is solid, what is a guess, what is missing.
