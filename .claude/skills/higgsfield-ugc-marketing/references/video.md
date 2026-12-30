# Script and video

## What AI footage may show

The camera here is a model. It draws a convincing texture, a clean pan or a dry bag whether or not the real product does that.

- **Fine:** a person, a place, holding the product, and its ordinary use when the user confirmed that it really works this way: pressing the button, putting on the blush, washing a plate.
- **The model has to see the part that moves.** A photo of it open, or a few seconds of phone footage as a reference. The same goes for a button or a pump the script relies on: ask for five seconds of somebody pressing it. With only a closed photo it guesses the inside, so in that script it stays closed, or their own clip shows the opening. If opening it is the best thing about the product, ask for it with the shots after the script and say why.
- **Not fine:** anything a buyer would take as proof. A result on skin, before and after, a stain gone in one wipe, speed, strength, how long it lasts, "it doesn't leak", how much is inside.
- **Before posting, the user does the same thing with the real product next to the screen.** If the real one does less, the video isn't posted.
- **When the buyer's main doubt needs proof,** ask for ten seconds of real phone footage of exactly that and cut it into the video as it is. Tell them how: phone on a shelf, daylight from the front, one action, no talking. It's often the strongest part of the ad. Don't use the real clip only as a reference, because then the model draws the proof again.
- **How the two go together:** the AI video carries the voice from start to end, and in the seconds meant for the real clip the person just keeps talking to the camera. The real clip is filmed without talking and laid over exactly those seconds, with the generated sound left on. If you can run ffmpeg here, ask for the clips and do it. If not, any phone editor does it: add the clip as an overlay, full screen, sound off, and the AI note on top of it. Mark the seconds in the script as "your clip".
- **No footage:** write a script that raises the question and shows the situation, and leave the promise out.

## The phone version

For somebody who films it without AI. Keep the idea, the reason and the first two seconds; take out the invented person and the AI note. The owner says the lines in their own words ("we", "at our place"), or nobody talks and the lines become text on screen. Give it as a list to film from: three to five shots, each with what is in the frame, seconds and the line, plus one line on light and where the phone stands. Then how to put it together: order, text, sound. Nobody else in the frame without their yes.

## The formats

| | Product review | Talking head | Problem–solution |
|---|---|---|---|
| What carries it | Hands, the product, proof | A person and a reason to talk | A small everyday scene |
| Talking | Optional | Always. A silent person isn't a talking head | Often none |
| Length | 10 to 20 s | 15 to 60 s | 10 to 20 s |
| The product | From the first second | In use during the story, not presented | Arrives by the middle |
| Best for | Things you can hold and show | Services, apps, courses, pages, products with a story | Anything that removes something annoying |

A **story** is a talking head where the person does something ordinary (makeup, cooking, packing) and talks about something else. The product is only in use. It's good for getting known and weak for direct sales, so the name goes into the tag, the caption or a small line at the end.

Only one photo of a closed product? A talking head who holds it, or a problem–solution scene that ends when the product arrives, both work without opening it.

## The script

- **Two seconds.** Start with a statement or in the middle of an action. Worn-out openings to avoid: "Are you tired of", "I'm obsessed", "You need this", "Stop scrolling", "POV", hands tucked behind the ears.
- **Count the words, row by row.** About 2.5 a second: a 3-second row holds 7 or 8 words, 15 seconds hold 37. An opening may run a little faster, never above 3 a second. That is English. Languages with longer words, such as Russian, German or Kazakh, get about 2 a second (15 seconds: 30 words); say every row aloud with a timer, and pick words that are easy to say. Write the total next to the limit.
- **One action per row, with one hand,** and say whose. The product starts each row where the last one left it: out of the bag before it's held up. A pour, a slide and a turn to the camera in three seconds come out as a blur.
- **One reason per video.** The other reasons become the next videos.
- **Show it, don't say it.** Write what the camera sees, then what the person says. Cut what is said if it's already seen. What the camera may show is above.
- **A friend is listening.** Use the words buyers use, never a whole sentence from somebody's review. Read each line aloud; if a person wouldn't say it at a kitchen table, or "it" could mean two things, rewrite it. A half-finished thought or a small slip is welcome in a talking head.
- **The person is an actor.** No "I bought this", no "I've used it for months", no "my favourite", no results. They present and show: "this one's got the soap inside", "you just push it down".
- **Every action in order,** with seconds. Without an order the model jumps to the last one.
- **End small.** The result in use, then one next step that fits the goal.

Show it as a table: **time · what we see · what they say · text on screen.** For a market with another language add a translation column.

## How it should look

Real doesn't mean poor. Videos that feel like a friend's post are well lit and tidy. Check each prompt for these:

- **Light:** soft light from the front, close to the phone, so the face or the product is bright and has colour. Plain grey daylight from the side makes everything look cheap.
- **Place:** an ordinary, nice home, gym, garden or street for that country. Few things, clean, one step nicer than average. Not a palace, not an empty room.
- **Person:** someone the buyer would like to listen to, dressed for the scene, tidy hair and nails, normal skin with pores and one small natural detail. No plastic skin, no beauty filter.
- **Camera:** like a phone on a shelf or in a friend's hand. Sharp where it matters. No digital zooms, no jumps inside a sentence, no focus that wanders.
- **Pace:** if the format allows it, two or three angles with clean cuts, each showing something new. A one-take talking head stays one take.
- **Headline:** if the opening needs one, two to four words in a bold clean font, high in the frame, below the AI note, spelled exactly as written.

## The prompt for Muse Video 2.0

Connector id `muse_video_2_0`. Checked in December 2026: 4 to 30 seconds, whole numbers, 720p, 9:16 and other formats, voice and sound included, up to 20 reference images, 5 videos and 5 audio clips; it can edit and extend a finished clip. Look the model up before the first generation, because limits and prices change. If it isn't there, say so and let the user choose from what is. **A language other than English:** look in the model's entry for whether it speaks it. Not stated there: tell the user on the price card that the first video is also the test of the speech, and have a version ready without talking, with text on screen.

It reads context well, so describe the situation and leave out the camera jargon. Be exact about three things: the product, the order of the actions, the words.

1. **What it is.** "Vertical phone video, 15 seconds, filmed by a woman in her thirties in her own small kitchen in Chicago."
2. **References.** One line per picture: "Image 1 is the product. Keep its shape, colour, parts and label exactly as shown."
3. **Why this person is talking right now.** One sentence. It changes the whole performance.
4. **What happens, in order,** with seconds. The first frame is already moving.
5. **The lines in quotes,** each once, with how it's said.
6. **Look and sound** from the list above. Real room sound, no music.
7. **Text on screen,** exact words in quotes, or "no text on screen". Text over four words (a longer AI note too), any text in letters other than Latin, and the AI note of a video with the user's own clip in it are safer added at the end. Then ask the model for no text. If you can run ffmpeg here, you add it; if not, the user does it in a phone editor, and you tell them twice: under the script ("you add the text yourself") and on the price card. Give them the steps with the exact words and seconds, the "AI-made" note included.

**Read the prompt once more against itself and the script.** The phone that films can't also be in her hand or lie in the shot. No town, object or gesture that wasn't in the script. Every line has the same seconds as in the script.

Describe what can be seen: "she stops pouring and looks at the bottle", not "she is impressed". An unusual part of the product needs its own sentence on how it moves.

**A service as the product** (a salon, a cleaner, a trainer): show the visit, not the result. The invented person is a guest or a presenter, never the real owner or a named member of staff, and never says what the place did for them.

**A place as the product** (studio, gym, café): the generated room is a background for the person, made from real photos, with the same layout and number of machines or tables, checked by the owner. A line like "this is the room you'd walk into" needs the real room: ten seconds of phone footage or a real photo laid over it.

**One person in several videos:** make the first video, let the user (type C: also the client) say yes to the face and the room, then use a clear frame of it as a reference for the others and describe the person, place and light in the same words. No separate picture is needed for that. One of the person made first is worth it for a page with a character; its price goes on the card.

**Longer than 30 seconds:** split at a natural pause, extend the finished part instead of starting a new one, then compare the last frame of one with the first frame of the next.

## Order of work

1. Upload the product photo. Ask the connector for the exact cost.
2. Card 6. Generate only what was approved.
3. Look at every result, also at a video the user brings, with `scripts/look_at_video.py`: the first three seconds, every second, both sides of each cut. `sharp_changes` in its report names the digital zooms. When something looks odd, cut that moment out bigger: `ffmpeg -ss 8 -t 1 -i video.mp4 -vf fps=6,scale=720:-2 look_%02d.png`. Check hands, label, teeth, joints between parts, jewellery and makeup from shot to shot, whether a liquid or cream keeps its colour, whether the product itself changes (light sliding over glass or metal isn't a change: look at shape, rim, cap and label before you call it one), and whether the promised action really happens (the button is pressed before the soap comes). Compare with the product photo. If the video can't be opened here, use the connector's video analysis after telling the price, or give the user the vetoes from `debate.md` to check. Never describe what you haven't seen.
4. Get the words, because half of a talking video is in them. In this order: the user's own text of what's said; a transcript, if a speech tool is available here; the connector's video analysis in the detailed mode, asked for every line word for word with its second, for doubled words and for lips that don't match (it costs credits, so say the price first and wait). If none works, judge the picture only and say so on top.
5. The full argument from `debate.md`.
6. **One wrong detail:** edit mode, name the one change, say that everything else stays, then check the whole clip again. **A wrong performance or idea:** a new take or a new script. After three takes of the same shot, change the shot. Every retake is paid, so it's the user's decision.

## Credits and plans

- The price of a video comes from the connector's cost estimate, never from memory. **No connector yet:** take it from the current official Higgsfield page, call it an estimate, and say that the connector will show the real one before anything is paid. Pages disagree, or a price is a promotion with an end date? Plan with the higher number. No official price found? Say so and leave the number open.
- **In money:** what they pay for the plan or pack divided by the credits in it. Ask the connector to show plans and credits, or open the current price page. Say that a plan is paid as a whole, not per video.
- **Before someone buys a plan for this:** look up on the current plan page whether Muse Video 2.0 is included, what the plan costs as a whole and how it renews, and give them the link. Not confirmed? Then they connect their account first and check the model and the price there, before paying. If the plan doesn't have it, use another model it lists, with its price, or film on the phone.
- Small budget: say right after they name it what a plan takes out of it.

## More versions: Ad Multiplier

It works from a **finished video of 4 to 30 seconds**, so not from a one-minute clip, and it can't make the first one. Load the current instructions with `get_preset_instructions`, preset `/ad-multiplier`, and follow them. It can give a new opening or ending with the rest untouched, or film the same ad again with another cast, language and country. These versions come from another video model, so the look and the price can differ. Show the price and wait for a yes.

For another country don't only translate. Change the home, the person, the habit and the words, and check the season there.

## File names

`product_idea_opening_person_length_date.mp4`, for example `brush_onepush_plate_hands_10s_2026-12-26.mp4`. In a month nobody will remember what "final 3" was.
