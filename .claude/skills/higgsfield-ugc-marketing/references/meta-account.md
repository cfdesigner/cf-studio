# The user's own Meta ad account

Official connection through Higgsfield, for the user's own account only. **This skill reads results and never changes a campaign.**

## Connect

1. Read the card `meta_connection`, action `get`, with `meta_ads_read`. If an account is already bound, name it and ask whether it's the right one.
2. If nothing is bound, call `meta_ads_connect` and give the user the login link exactly as it came. They log in themselves. Never ask for a password or a code.
3. When they say it's done, read `meta_connection` again. If there are several ad accounts, ask which one with buttons, then set that one. This is the only write action this skill may use.
4. If the tools aren't there or the login fails, offer the export instead. Don't loop.

**Export:** in Ads Manager, the user opens the Ads tab, picks the longest period with spend, breaks it down by day, and exports the table as CSV. Without days nobody can see when an ad got tired. Useful columns: day, ad name, amount spent, impressions, link clicks, 3-second video plays, purchases or leads, purchase value.

## Read

Call `meta_ads_tools` with the card name before its first use; it returns the exact arguments. Read `meta_conventions` first if it exists, because it holds the account's own targets.

- `meta_insights` · `get`, `level: ad`, sorted by spend, for the last 90 days. If there was little spend, use `maximum`.
- The same with breakdowns: `age,gender`, then `publisher_platform`, one at a time.
- 3-second plays come as the `video_view` action. It is not in the default list, so request it in `action_types`.
- `meta_creatives` for the best and the worst ads, to see what they show.

Keep it to the product in question. Don't open leads, customer lists or audiences: they hold personal data and this job doesn't need them.

## Judge

Put the rows into a CSV with the columns ad name, spend, impressions, 3-second video plays, link clicks, purchases or leads, purchase value, start, end (or one row per ad per day), and run `scripts/ads_report.py`. It gives the rates, the likely range and the verdict per ad. `references/analysis.md` explains how to read the pattern.

- Compare the account with itself first. A "good" number from the internet doesn't know this product's margin.
- An ad that ran only in a sale week or only to past buyers looks better than it is. Say so.
- Spend and clicks but no events at all: tracking is probably broken. Say that first, every other conclusion depends on it.

Show three lines under the table: **the best ad and why · the worst ad and why · what to repeat.** Numbers in the account's currency.
