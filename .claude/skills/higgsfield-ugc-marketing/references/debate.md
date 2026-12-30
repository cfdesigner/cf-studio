# The argument

A single reviewer is polite and finds everything fine. So the work goes through a panel whose members want different things, vote before they hear each other, and then have to answer each other. The user gets a verdict they can trust and can read who said what.

- **Short argument**, over the ideas and over the script: Skeptic, Scroller and Buyer vote blind, Rules checks the vetoes, one exchange, the judge decides. Money joins for ideas. The rule for "everybody agrees" below counts here too. For ideas each role picks its favourite and the one it would drop, instead of post, fix, drop. For a script the points name a row of the table.
- **Full argument**, over the finished video: everybody, all three rounds.

## Who is in the room

| Agent | Wants | Looks at | Scores lines |
|---|---|---|---|
| **Defender** | To post it | What works and why | 3, 8 |
| **Skeptic** | To stop it | The weakest second, the broken detail, the cliché, the reason it will be ignored | 3, 4, 8 |
| **Buyer** | Their problem solved | The idea, script or video as the group it is made for, with their doubts and their words | 5, 6, 7, 9 |
| **Scroller** | To keep scrolling | The first three seconds without sound. Has no interest in the product | 1, 2 |
| **Money** | To learn something for the money | Whether this test answers a question, what it costs, which cheaper version would answer the same | 10 |
| **Rules** | Nobody hurt, nothing false | The veto list below, and whether what the others claim is true. Doesn't argue about taste | – |
| **Judge** | One clear decision | The arguments only. Speaks last and hasn't voted | puts the sheet together |

Start each one as a separate subagent if the client can, and say in one line that it takes a few minutes. Keep it small: with several videos every role judges all of them in one go instead of a new panel per video, and in round 2 only the Skeptic, the Defender and those whose vote is attacked speak again. If it can't, do it alone, one role at a time: write the role's vote down fully before starting the next one, and don't go back to change it. Look at the pictures again for each role with that role's question. If every role says the same thing, you didn't switch sides: start with the Skeptic and look for what nobody named.

Give every agent: the brief (product, main group, goal, and the idea or script if there is one), its role from the table, its lines of the score sheet, and the material. For a video that means the pictures and the report from `python3 scripts/look_at_video.py video.mp4 outdir`, and what is said with the timing. **Never tell them who made it, what others think or what you think,** and tell them to open nothing outside their material: the user's sales files are nobody's business here. If the buyer was never researched, the Buyer works from the brief and says so. For a type D sample the Buyer is the guest who watches, and the Skeptic also asks the owner's question: would I put this on my shop's page?

## Round 1: blind vote

Each agent returns, without seeing the others:

- **Vote:** post · fix · make it again · drop the idea
- **Two or three points**, each with a second and what is visible or heard there: "0:03, the picture jumps closer in the middle of a word"
- **Scores** for its lines, or "can't check" with the reason
- **What would change my mind**

A point without a second (for an idea: without a line or a finding) doesn't count. "Feels off" isn't a point. Nobody may claim to have heard or seen something that isn't in the material. The Skeptic and the Defender both read `sharp_changes` in the report: a digital zoom, or a jump inside one take, is something people notice at once.

## Round 2: they answer each other

Show everyone all the votes. Each agent:

1. takes the **strongest** point against their own side, not the easiest, and answers it;
2. picks one point of someone else's they think is wrong and says why, with a second;
3. keeps or changes the vote. A change needs a reason that came up in the argument. Agreeing to be nice isn't one.

**If nobody or only one voted differently in round 1** (Rules and the judge don't vote), the Skeptic builds the best case against the majority: against "post" that's "make it again", against "fix" it's whichever of "post as it is" and "make it again" has more behind it. The others must answer it. Easy agreement is the most common way a weak video gets through.

**If two agents still contradict each other on a fact**, cut that second out as a bigger picture and look again. Facts get checked; only taste gets argued.

## Round 3: the judge

The judge doesn't take an average. A wrong product with a great opening isn't "seven out of ten", it's a video that can't be posted. The judge first names the smallest change that would solve the main problem, and the verdict follows from its size:

| Verdict | When |
|---|---|
| **Post it** | No veto, and nothing in it would make the buyer leave. Only the AI note or the last line is missing? Then it's "Post it once these are added", and you name them |
| **Fix it first** | One editing session solves it: new text on screen, a cut, a covered second, or a new opening. At most three edits, the most important first, and free ones in a phone editor before paid ones |
| **Make it again** | The performance, the light, the place or the product is wrong through most of the video |
| **Drop the idea** | Even a perfect take gives this buyer no reason to care |

Then: **score** from the sheet · **what decided it**, the argument that won and the one that lost · **what to change** and how, the most important edit first · **who still disagrees** and why, in one line. If nobody does, write the strongest point that lost and why it lost; never "nobody". If the test later proves them right, the user should know.

## Score sheet

Ten lines, ten points each. 10 = nothing to change, 7 = fine, 4 = hurts it, 0 = missing. Where two agents scored the same line, the judge picks one and says why; no averages. If half of a line can be checked, score that half and name the other as open.

1. **Stops the thumb.** Something is already happening, or a clear statement, in the first two seconds
2. **Clear without sound.** You know what it's about by second three
3. **The person.** Looks and moves like a real, well-kept person; skin has texture; the face stays the same
4. **The product.** The same shape, colour, parts and label as in the photo, all the way. Without a photo: score only whether it stays the same from shot to shot
5. **One reason to care.** You could repeat it in one sentence
6. **Shown, not promised.** The product is really in use, the way it works in life
7. **The words.** Sound like that person talking; lips match; nothing said twice. Without talking: the actions tell it, and the sound is real
8. **The picture.** Soft light from the front, an ordinary nice place, steady framing, cuts with a reason, stylish readable headline
9. **Fits the market.** Person, place, habits and words belong to the country
10. **The ending.** The result in use and one small next step that fits the goal

**Read the lines through the goal and the format.** A story video where the product is only in use and nobody mentions it, made to get known, needs the name somewhere (a tag, the caption, a small line at the end). It doesn't need a reason to buy or a call to order, so lines 5 and 10 ask: would you remember whose it was?

**A line that can't be checked gets no points and isn't counted.** The rest is a share of 100. If three or more lines can't be checked, give no total. Say what's strong, what's weak and what is still open. No sound means line 7 and the claims are open: write **"Judged by the picture only"** next to the verdict and give the user the three things to listen for: a word said twice, a promise nobody checked, a voice that doesn't match the lips.

**The verdict decides, not the total.** The lowest line shows where the work is. A small edit doesn't need a new score.

The score says how well it's made. **It isn't a forecast of sales**, and you say so with every score.

## Vetoes

One of these and it isn't posted, whatever the score. Say how to get rid of it.

- the product is wrong: shape, colour, parts, a misspelled label
- **a made-up proof:** a result, a before and after, "doesn't leak", a stain gone in one wipe, that comes only from the model
- the product does something the real one doesn't, or works without the step it needs (soap comes and nobody pressed)
- broken hands, teeth, eyes or objects passing through each other, visible at normal speed
- a claim nobody confirmed; a health, body, weight or money promise, also when the client insists
- an invented customer: "I bought this", "I've used it for months", "my favourite", a ranking or a rating from a person who doesn't exist. An AI person may present and show; they can't have experience
- another brand, logo, known character, song or a real person without a written yes
- a child on screen
- a joke, a casting or a scene built on race, nationality, religion, gender, body or disability; politics or a real tragedy; sexualised framing
- a made-up deadline, shortage or discount
- text on screen with a mistake

**Not a veto, but open until the user has checked it:** no product photo to compare, or ordinary use nobody confirmed. Write "before posting, do this with the real one next to the screen" and give the verdict on the rest. A video with only open points can still be "Post it" with that one check: it stands in the verdict line ("Post the brush, once the real one does the same"), said once and without a card, and the caption doesn't wait for it.

## What the user sees

Short by default, like a scene from a meeting: five to seven lines for one video, three for each when there are several. Pick the voices that said something new, not all of them:

> **Skeptic:** "0:03, the picture jumps closer mid-word. People will feel it's edited to hide something."
> **Defender:** "The opening line is the strongest we have. Reshoot that and we lose it."
> **Scroller:** "I stopped for the first line. I left at the jump."
> **Judge:** Fix it first. 74 out of 100. Take out the jump at 0:03 and keep the rest.
> **Still disagrees:** Buyer, wants to know how long the scent lasts.

Then card 7. "Show me the whole argument" opens one table: who, first vote, strongest point with its second, last vote. Under it only the score lines below 7. Several videos: the one that was picked first.

**The user's decision is final**, except for a veto. If they go against the panel, do it their way and write their reason into the summary. When real results come back, compare them with the panel's score and say who was right. If this brand's numbers keep beating a rule on the sheet, drop that rule for this brand.
