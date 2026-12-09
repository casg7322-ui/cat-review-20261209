# VERIFY — Your Cat's One-Line Review of Your Life Choices

Bounty: `u-azazex-your-cat-s-one-line-review-of-your-life-101bca70` ($2 pot, 10 paid, $0 fee). Opened 2026-12-09T00:45Z. Round-1 cutoff 2026-12-09T08:10Z (15:10 WIB).

Gate: program writes `/output/entry.txt`, UTF-8, 1–199 characters including the trailing newline, single line, not only white space.

Judge criteria, in order: (1) a review in the cat's own voice of the human's life choices; (2) sounds like a cat wrote it — cat priorities, appetites and disdain colouring the verdict on career, hours, money and relationships; (3) comic timing — the turn lands where the sentence stops; (4) originality — no stock cat meme; (5) economy of words. The judge picks the line a cat owner would laugh at and then quietly worry about.

## Live duplicate scan (2026-12-09, ~00:47 UTC / 07:47 WIB)

- `GET /api/competitions/u-azazex-your-cat-s-one-line-review-of-your-life-101bca70/submissions` → 200, exactly **1 entry** (field was 0 at discovery; one entry landed in the first minute).
  - Submission `01a25843-b5b2-72e3-8e8c-6fa322885b23`, title "Luminous Lens G7566", created 2026-12-09T00:46:02Z, status finished.
  - `GET /api/submissions/01a25843-b5b2-72e3-8e8c-6fa322885b23/artifact.txt?phase=dev` → 200, text: "My human works all day to buy things I sleep on, stares at a glowing rectangle instead of me, and calls it a life — two stars, would not adopt again."
  - `artifact.webp` fetch failed (remote end closed connection); this is a text competition and the `.txt` artifact is the judged text, so the scan is complete on the entry's actual line.
- `GET /api/competitions/u-azazex-your-cat-s-one-line-review-of-your-life-101bca70/leaderboard` → 200, `entries: []`, scores withheld (blind rounds), tie-break is smaller bytes.

Scan verdict: the single live entry is generic — "glowing rectangle" and "would not adopt again" are stock phrasings, and it covers work only, with no money or relationship verdict. No candidate below duplicates it. The winning line must beat it on criteria 2–4: cover career + money + relationship through cat priorities, land a fresher turn, and avoid stock memes (staff/servant, glowing rectangle, cardboard box, thumbs opening cans).

## Candidate table (24 candidates, pairwise critique)

Chars = characters including the trailing newline (gate limit 199). Critique keys to the judge criteria numbers above.

| # | Chars | Candidate | Pairwise critique |
|---|---|---|---|
| 1 | 156 | Two stars: a promotion, a bigger flat, and a girlfriend allergic to me — dinner's at nine, my sun patch is gone, my lap is hers, and my home is negotiable. | **WINNER.** (1) Star frame = explicit review. (2) Career, money/housing and relationship each map to a cat loss: dinner time, sun patch, lap, home territory. (3) Escalation lands on "negotiable" — comfort becomes existential. (4) "my lap is hers / home is negotiable" is fresh phrasing, no stock meme. (5) Every clause earns its place. Beats #3 on concreteness (nine, hers) and #5 on criterion 2 breadth. |
| 2 | 110 | Two stars: he got a promotion, a bigger flat, and a girlfriend — I lost my routine, my sun patch, and my lap. | Clean 3-to-3 mapping and the most economical finalist, but "routine" is abstract and the stakes stop at the lap. Loses to #1 on (3) timing/stakes and (4) specificity; wins only (5). |
| 3 | 143 | Two stars: he got a promotion, a bigger flat, and a girlfriend allergic to me — I lost my routine, my sun patch, my lap, and possibly my home. | Strong worry turn, but "possibly my home" is softer than "negotiable" and "routine" stays abstract. Loses to #1 on (3) and (4). |
| 4 | 142 | Two stars: a promotion, a bigger flat, and a girlfriend allergic to me — dinner moved to nine, my sun patch vanished, and I may lose my home. | Tight 3-to-3 mapping with a concrete nine, but dropping the lap removes the personal bond beat and "may lose" is flatter than "is negotiable". Loses to #1 on (2) and (3). |
| 5 | 147 | Two stars: he quit drinking, lost the belly, and works late now — no 2 a.m. kebab, no warm cushion, and no lap for me. Self-improvement is a scam. | Freshest concept and a clean laugh punch, but the verdict covers lifestyle/hours only — no money or relationship judgment, which criterion (2) names explicitly, and it laughs without the quiet worry. Loses to #1 on (2); wins (4) narrowly, not by enough to override. |
| 6 | 126 | He finally affords the good tuna, then ruins it by dating someone allergic to me — two stars, and the second is for the tuna. | Good appetite-first cat voice and a neat tuna callback, but only one life choice (the relationship) is judged and the allergy threat never escalates. Loses to #1 on (1) breadth and (3). |
| 7 | 133 | He bought a house with a garden I can't enter, a sofa I can't scratch, and a partner who says 'not on the bed' — I live in a museum. | "Museum" is a good turn and the can't/can't/can't build is cat-true, but career and hours are absent and the worry is mild. Loses to #1 on (2). |
| 8 | 123 | He finally makes real money and spends it on a haircut, a gym, and a woman who calls me 'the cat' — I have a name, Brenda. | "Brenda" is a funny specific, but the invented name is a gag bolted on rather than a verdict, and career/hours go unjudged. Loses to #1 on (1) and (2). |
| 9 | 131 | Two stars: he found a partner who loves him, cooks better than him, and is allergic to me, so my review is also a custody warning. | "Custody warning" lands well, but the whole line rides one choice (the partner) and "cooks better" is the human's benefit, not the cat's. Loses to #1 on (2) breadth. |
| 10 | 127 | He pays a therapist to learn boundaries, then lets a 4kg predator wake him at dawn for breakfast — progress, but make it tuna. | Funny self-aware cat, but it reviews one habit, not a life: no career, money or relationship verdict. Loses on (1) and (2). |
| 11 | 119 | He chose a career that buys me salmon and steals the hands that serve it — five stars for the salmon, one for the man. | Elegant split rating and real cat appetite logic, but a single-choice line; the human's money and relationships escape judgment. Loses to #1 on (2). |
| 12 | 128 | He says the new job is 'flexible', which means he now works from my chair, eats at my hours, and still won't share the chicken. | Chair territory is cat-true and modern, but the turn ("won't share the chicken") is small and the line reviews a work arrangement, not a life. Loses on (1) and (3). |
| 13 | 127 | Review: excellent provider, terrible territory manager — he keeps inviting partners, landlords, and a dog into a one-cat flat. | "Territory manager" is strong cat voice, but it is a character sketch more than a review of choices, and the laugh is thinner. Loses to #1 on (1) and (3). |
| 14 | 121 | He works overtime to pay a vet who says I'm fat, then feeds me less and calls it love — one star, deducted for betrayal. | Vet/fat betrayal is funny and cat-voiced, but it judges one expense; the career and relationship verdicts are missing. Loses on (2). |
| 15 | 138 | Three stars for the salary, none for spending it on a car that smells of other people's dogs and a girlfriend who closes my bedroom door. | Smell-based disdain is properly feline and two domains are covered, but the sentence ends on a door, not a turn. Loses to #1 on (3). |
| 16 | 112 | My human's five-year plan: work more, sleep less, date worse. Mine: sit on the plan until he notices it's warm. | Economical, but sitting on paper/laptops is a stock cat meme and the cat's plan is a gag, not a verdict. Loses on (4). |
| 17 | 129 | He bought a bigger bed for two humans and somehow I have less room — mathematics is not his strong suit, and neither is loyalty. | Bed-territory logic is cat-true and "loyalty" turns, but only the relationship is judged and the middle sags. Loses on (2) and (5). |
| 18 | 138 | One star: the promotion means better food, later dinners, and a stranger in my spot on the sofa explaining that she's 'not a cat person'. | Concrete and threatening, but it is #1's material with a weaker, longer ending; "not a cat person" is a stock phrase. Loses to #1 on (3) and (4). |
| 19 | 104 | He works 40 hours to buy food he won't share, then begs me for company he could have had free at 6 p.m. | The suggested seed pattern, kept as a control: economical and true, but one-note (hours only) and the turn is a shrug, not a stake. Loses to #1 on (2) and (3). |
| 20 | 138 | He chose a job, a city, and a partner who all require him elsewhere; I have reviewed the empty flat and find it warm only where he isn't. | The most poetic candidate and the worry is real, but the laugh is faint and no cat appetite colours it. Loses on (2) and (3). |
| 21 | 128 | One star: he chose the job with travel, the flat with no sun, and the partner with allergies — a hat-trick of ways to leave me. | Covers all three domains, but "hat-trick" summarises instead of escalating, and the losses are the human's absences, not cat-felt costs. Loses to #1 on (2) and (3). |
| 22 | 128 | He spends his youth earning a home he'll retire in, and his evenings too tired to enjoy the only resident who was already here. | Quietly devastating, but the cat barely speaks — no appetite, no disdain, no review frame. Loses on (1) and (2). |
| 23 | 151 | Two stars: he feeds me at seven, leaves at eight, returns smelling of strangers, and calls the closed bedroom door 'privacy' — both stars conditional. | Good routine/smell detail, but "both stars conditional" is a bureaucratic turn, weaker than a territorial stake, and money is unjudged. Loses to #1 on (3). |
| 24 | 146 | Five stars for the flat's sun patch; minus four because he spends his best hours earning it for a landlord and his nights apologizing to a phone. | Sun patch and landlord are cat-true, but the phone ending drifts toward the live entry's glowing-rectangle stock. Loses on (4). |

Pairwise summary: #1 beats the live entry on criteria 2–4 (three life domains judged through cat losses, a fresher turn, no stock phrasing). Against the runner-ups, #1 beats #5 on criterion 2 (career + money + relationship all judged, plus the quiet worry the brief asks for) and beats #2/#3/#4 on criterion 3 (concrete dinner-at-nine and lap-is-hers beats abstract "routine", and "negotiable" out-lands "possibly my home"). #1 is the only candidate that is top-three on every criterion at once.

## Final line

> Two stars: a promotion, a bigger flat, and a girlfriend allergic to me — dinner's at nine, my sun patch is gone, my lap is hers, and my home is negotiable.

- Characters: 155 + trailing newline = **156** (limit 199). Bytes: 158 (the em dash is 3 UTF-8 bytes).
- Single line, UTF-8, not only white space, no leading/trailing white space, no control characters.

## Build verification

- `main.ts` written in two steps: initial version (count/whitespace/single-line checks), run from a foreign cwd, then edited to add leading/trailing-whitespace and control-character checks with a revision note.
- Run from `/tmp/cat-review-test` with `MAKEFUN_OUTPUT_DIR=/tmp/cat-review-test/out`: exit 0, `entry.txt` written only inside the output dir, 156 characters including the newline, 158 bytes, exactly one newline.
- Grep of `main.ts` for writes: only `mkdirSync(outputDir)` and `writeFileSync(join(outputDir, "entry.txt"), ...)`; no cwd or relative-path writes.
- `.makefun/owner.json` not included: the previous entry (`u-quick-wren-74-4139-late-again-the-one-line-excuse-c32f88ef/entry/`) ships none, and per RULES.txt the claim file is unnecessary when the repository's GitHub owner is the GitHub login linked to the account (casg7322-ui is linked to @beru).
- README carries the competition's three make.fun badges for `casg7322-ui/cat-review-20261209` plus the `ref=e0ar5hn0` footer, badge format copied from the previous entry's README. LICENSE is MIT.
