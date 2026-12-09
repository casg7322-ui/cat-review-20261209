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

## Round 2 result and v3 revision (2026-12-09, 22:46 WIB)

- Round 1: v1 ranked 1804 of 3360 (49.493%). v2 replaced the line with a descending 4-2-1 star rating ending on the human knocking before entering the cat's bedroom.
- Round 2 (cutoff 22:35 WIB, judged 22:39 WIB): v2 ranked **576 of 3907 (50.694%)**. Field at the 22:46 WIB check: 4175 submissions. The final heat takes the top 500 from the latest round standings, so 576 sits outside the cut and pays $0; the final-round slot was still available with day quota left.
- R2 neighbours above v2, read from `artifact.txt`: 571 "…Verdict: very well trained. Sit. Stay. Good human." (borrowed dog-command reversal, no rating frame); 572 "…Goldfish have made better choices than him — and I ate one." (glowing-box template, acted closer); 573 "He paid the vet $200 to ask why I knock things off tables. I knocked the invoice off the table." (cleanest acted punch, one vet visit); 574 "Annual review: your salary buys excellent salmon, your hours buy an empty lap, and your love life? I have vetoed two of them." (broadest cat-currency load, abstract closer); 575 "…delegated the worrying to me. I never agreed to be management." (abstract closer).

### v3 candidate work

- 15 fresh candidates across 6 mechanisms, char counts verified by script, none reusing a neighbour punchline mechanism (no dog-command reversal, no ate-the-goldfish, no knocked invoice, no vetoed love life, no management delegation, no glowing box).
- Top 3 pairwise-tested criterion by criterion against 571–575 and v2: the leather/plastic-box line, "I am the side effect", and the nine-lives mortgage line. The side-effect and mortgage lines lose criterion 2 to 574 and the last-words criterion to 573, so neither clears the replacement bar.
- The plastic-box candidate first read "…a two-hour commute, and no lap until nine…". A parent refinement swapped the commute for "a girlfriend allergic to me": "no lap until nine" already carries the hours verdict in cat-felt form, while the girlfriend adds the relationship domain criterion 2 names and v2's neighbours cover. Rejected variants: an "Annual review, one star…" opener (177 chars, frame gain not worth the length) and a commute-plus-girlfriend version with no lap (172 chars, loses the most cat-felt stake).

### v3 pairwise summary

- vs 571: wins all five criteria. vs 572: ties the star frame and the last-words turn, wins cat-priority breadth and originality. vs 573: wins review frame, life breadth and originality, ties the last-words turn (acted invoice vs priced box), loses economy to its 116 chars. vs 574: level review frame, wins breadth (scratch ban, allergic girlfriend, lap-until-nine, salmon price, carrier against salmon, empty lap, vetoed love life), wins the last-words turn (visible demotion against abstract count), wins originality, loses economy. vs 575: wins frame, breadth, turn and originality, loses economy narrowly.
- vs v2: v2's triple rating performs "review" harder, but the criterion-2 breadth difference is much larger (v2 has no hours, no relationship, no salmon, no lap), and the box-plus-price turn lands twice where the knock lands once. Under the judge's ordered weighing, the larger later difference decides.

### v3 final line

> One star: his promotion bought leather I must not scratch, a girlfriend allergic to me, and no lap until nine — three hundred tins of salmon, and I ride in a plastic box.

- Characters: 170 + trailing newline = **171** (limit 199). Bytes: 173 (the em dash is 3 UTF-8 bytes).
- Single line, UTF-8, not only white space, no leading/trailing white space, no control characters.
- Honest limit: beating ranks 571–575 is necessary, not sufficient. The paid places are the top 10 of roughly 4175 entries, and the blind final re-ranks everything, so a paid finish is a long shot for any single line. The 300-tins-to-plastic-box image is the plausible mechanism — a price in cat currency colliding with a concrete demotion — not a prediction.

### v3 build verification

- `main.ts` revised in two edits: the line and its rationale first, then the gate comment recording the 171-character / 173-byte count against the tiebreak toward smaller text.
- Foreign-cwd run from `/tmp/cat-review-v3-test` with `MAKEFUN_OUTPUT_DIR=/tmp/cat-review-v3-test/out`: exit 0, `entry.txt` written only inside the output dir, 171 characters including the newline, 173 bytes, exactly one newline, byte-identical to the line above. Write grep: only `mkdirSync(outputDir)` and `writeFileSync(join(outputDir, "entry.txt"), ...)`; no cwd or relative-path writes.
- Duplicate scan across the live field (4183 submissions, 4136 artifacts fetched, 47 fetch errors): no exact duplicate of the v3 line. Its distinctive phrases — "plastic box", "tins of salmon", "must not scratch" — appear in zero fetched entries; "leather" appears twice in unrelated lines. The clause "allergic to me" is common in the field (142 entries), but the judged mechanism — scratch ban, salmon pricing, plastic box — is unique to this line, and none of the five neighbours above v2 uses the allergic clause.

### v3 line anatomy

Clause by clause, against the judge's five criteria in order:

- "One star:" — the review frame is literal and immediate. The verdict
  is stated before any evidence, the way a real one-star review works,
  and the cat's disdain is in the score itself rather than in adjectives.
- "his promotion bought" — the career choice is the subject, and the
  verb makes the promotion an acquisition the cat then audits item by
  item. Nothing the human gained is described in human terms.
- "leather I must not scratch" — money judged by a scratching ban. The
  most expensive surface in the home is the one the cat is forbidden,
  which prices the purchase in feline currency without naming a sum.
- "a girlfriend allergic to me" — the relationship choice, judged as a
  territorial and health threat. She is listed between the leather and
  the lap because that is where she sits in the cat's accounting: one
  more acquisition that costs the cat something.
- "no lap until nine" — the hours choice, priced as a lap with a time
  on it. "Until nine" is the specificity that separates a felt loss
  from an abstract complaint about absence.
- "three hundred tins of salmon" — the car's price restated in the only
  currency the reviewer respects. The number is large enough to sound
  like a fortune and concrete enough to picture stacked in a kitchen.
- "and I ride in a plastic box" — the turn, saved for the last words.
  After the fortune in salmon, the reviewer's actual transport is a
  carrier. The demotion is visible, irreversible within the line, and
  funnier for being stated flatly, with no adjective doing the work.

Economy check: three acquisitions, one price, one consequence. Each
clause either prices a choice in cat currency or sets up the box;
removing any clause removes a judged domain or the price contrast.
The line is 171 characters against a 199 gate, and the 28 spare
characters are deliberate — a fourth acquisition would dilute the
turn the way v1's seven clauses diluted "negotiable".

## v4 revision (2026-12-10, watch run 00:44 WIB)

State at the 00:46 WIB check: round 1 had ranked v1 1804 of 3360
(49.493%), round 2 ranked v2 576 of 3907 (50.694%), and v3 stood
at stage scored, counting from round 3 — the final, cutoff 06:00
WIB. The field held 4347 submissions. Quota read: day cap 5,
taken 3, left 2, can_submit true, entry fee $0.

v3's soft spot was economy: at 171 characters it handed criterion
5 to every neighbour ranked above v2. A builder session produced
nine candidates; the strongest keeps all of v3's stakes but
itemises them as a ledger of grievances. One parent refinement:
"can't scratch" became "mustn't scratch" (two extra characters),
because a prohibition from the human is a sharper insult than a
mere inability.

### The v4 line

> One star. Promotion: leather I mustn't scratch. Girlfriend: allergic to me. Lap: none till nine. Salmon: 300 tins. And I ride in a plastic box.

- Length: 143 characters, **144** with the trailing newline
  (gate limit 199); 144 UTF-8 bytes, plain ASCII throughout.
- Against v3, criterion by criterion: T·W / T / T·W / T·W / W.
  The verdict-first ledger performs the review at least as hard;
  all four domains survive with the deprivation intact; five
  clipped beats set up a pattern the final full sentence breaks
  on the last words; the ledger format is new against this
  field; and the line is 27 characters / 29 bytes shorter.
  Nothing on criteria 1–4 is given back.
- Against the round-2 neighbours: 571 loses on all five; 572
  ties the frame and the turn, loses breadth, originality and
  economy; 573 wins only economy (its 116 characters cannot be
  matched at four-domain breadth) and ties the turn; 574 ties
  the frame, loses breadth, turn and originality, wins economy
  narrowly; 575 loses on all five.
- Duplicate scan of the live field: 4371 submissions listed,
  4318 artifacts fetched, 53 fetch errors, **zero exact
  duplicates**. The phrases that carry this line's mechanism —
  "plastic box", "300 tins", "mustn't scratch", "none till
  nine", "ride in a plastic", "tins of salmon" — occur in no
  other entrant's text. "allergic to me" is common property
  (143 entries) and "leather" turns up twice in unrelated
  lines. Two entries use a label style with the allergic clause
  (m-dwi-bahtiar-…, dde-mldin) but price different stakes and
  close on different turns — no scratch ban, no salmon price,
  no plastic box — so this line is not a copy of either.
- Safety valve: under Force_Last an earlier finished entry can
  be picked as the final while entries are open. Should v4's
  grade still be unfinished well before the 06:00 WIB cutoff,
  v3 (01a25b8b-3cd1-7064-b322-bbf150974220) gets picked instead.
- Honest limit, unchanged: ten places pay out of 4371+ entries.
  Beating ranks 571–575 is necessary, not sufficient; the
  itemised ledger ending in a pattern-break box is the
  plausible mechanism, not a prediction.

### How v4 was verified

- `main.ts` changed in two edits: first the line with its
  rationale, then the gate comment restating the count — 144
  characters, 144 bytes — against the smaller-text tiebreak.
- Run from a foreign working directory
  (`/tmp/cat-review-v4-test/cwd`, output directed to
  `/tmp/cat-review-v4-test/out`): exit 0, `entry.txt` created
  only inside the output directory, 144 characters and 144
  bytes with exactly one newline, byte-identical to the line
  above. A grep for writes finds only `mkdirSync(outputDir)`
  and the single `writeFileSync` into that directory.
- The README still carries the three make.fun badges for
  `casg7322-ui/cat-review-20261209`, and the repository About
  was read back through the GitHub PAT connector: homepage set
  to the bounty URL, topics including `makefun`.

### Reading the line

- "One star." The score comes first and stops dead, the way a
  genuine one-star review opens.
- "Promotion: leather I mustn't scratch." Career and money in
  a single beat: what the promotion bought is a surface the
  reviewer is forbidden to touch.
- "Girlfriend: allergic to me." The relationship choice,
  entered in the ledger between the leather and the lap —
  exactly where she sits in the cat's accounting.
- "Lap: none till nine." Hours priced as a lap with a time
  attached; "none" preserves a deprivation that a bare time
  would soften into a scheduling note.
- "Salmon: 300 tins." The purchase restated in the only
  currency the reviewer respects.
- "And I ride in a plastic box." The turn, held for the last
  words and given the line's only complete sentence, so the
  break in pattern does the work: after a fortune counted in
  salmon, the reviewer's own transport is a carrier.
