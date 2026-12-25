# SteJ Delta Project (STEJDP)

**Aliases:** SteJ Delta Project, STEJDP, Delta, the Calibration Mirror, Quidence (the
learning site that replaced Delta on the portfolio, 2026-10-08), Qidolab (Quidence's sister
puzzle site, live 2026-10-12; §1a), GambitAura / 罡曜 (the owner's strategy-game
series, formerly "NeoChess"; Chinese name 罡曜 gāng yào chosen 2026-10-28; first game 借路 Jielu; §1b).
When the owner mentions any of these names — in this repo or elsewhere — work inside the
framework defined in this file. This file is the project's persistent memory; keep it
updated when major decisions change.

**Owner:** Yizhen (Stephen) Jia — math educator (SAT/AP Calculus instructor), EdD student
in Leadership, Curriculum & Instruction at Westcliff University. Research lines: the
main cluster is GenAI's cognitive effects on learning (dissertation: how adult first-year
undergraduates judge that GenAI-assisted mathematics work is ready to submit; see §3);
graphicacy/data visualization as a tool for externalizing understanding, including a
PRISMA-ScR scoping review (Graphicacy × GenAI × Education) that doubles as Chapter 2.
"AI-native", "first generation", and similar cohort labels are retired everywhere.

**Owner's papers (both featured as cards in the portfolio's Research section, both
linked to EdArXiv preprints):**
- **MDC** — "Metacognitively Discordant Completion and the Aware Pass-Through of
  Non-Understanding in Generative AI Learning" (Jia, solo). Defines MDC as the
  conjunction of invested effort + formed first-person awareness that understanding has
  not occurred + releasing the completion anyway; distinguishes it from illusion/
  integrity/disengagement framings; grounds a planned interpretative phenomenological
  study anchored in graphicacy. When the owner says "MDC", this is what they mean.
  Preprint (live, moderation accepted 2026-08-24): https://osf.io/preprints/edarxiv/wzjxf_v1
  DOI: https://doi.org/10.35542/osf.io/wzjxf_v1 · Drive PDF backup:
  https://drive.google.com/file/d/16thgXqvKipqxEdw7ifAYVzbjH6gBkakn/view
- **ACB** — "The Absent Cognitive Baseline: Theorizing a Structural Gap in AI-Native
  College Students' Academic Self-Assessment" (Jia & Jiarui Xu). MDC's sibling
  construct: the case where a tool did the work before the skill formed, so no verdict
  about understanding can issue at all. Three dimensions: unknowability, false
  calibration, de-normalization of struggle; moderating-variable model (use/learner/
  environment-level); IPA proposed as the empirical path. Submitted to Postdigital Science and
  Education (2026-06-02; the site says "under journal review", never the venue).
  Preprint (live): https://osf.io/preprints/edarxiv/4cr8j_v5

**Scoping review (Chapter 2) and its page (added 2026-09-27, live since PR #18 /
delta#17; owner approved it on 2026-09-27 as an interim version, labelled "Interim version" with numbers as of about
2026-06-15, via `review/data/review.json` `version` / `as_of_approx`):** "Graphicacy in the Generative AI Era: A PRISMA-ScR Scoping Review of an
Emerging Three-Way Intersection in Education" (Jia & Xu; R1 Jia, R2 Xu). Protocol
registered on OSF 2026-05-26: https://osf.io/s8ebf/ (five RQs; RQ3, construct
operationalization, carries the analytical weight). Source records live in the owner's
Drive: `ScopingReview_Protocol`, `Search_Syntax` (Appendix A), `Charting_Codebook`
(Appendix C, with the *1_Charting_Matrix* tab), `TA Screening Kickoff` (2026-06-10).
State as of those records: 11 databases searched 2026-05-29 (85 records; ACM 75,
Scopus 5, EdSource 3, WoS 2, all others 0; ERIC's count is the 2026-06-09 isolated
re-run), +1 Google Scholar record, 83 after de-duplication, 38 proceedings
front-matter records, 45 left for close title/abstract reading; later screening
numbers are not recorded in Drive. Charting: S001 Hung & Lai 2025 and S002 Yan et al.
2025 included (audit pending), S003 DataliVR excluded at full text but disputed
("Disagreed (in discussion)", not a codebook value), S004 Kleiman & Fitzgerald
downgraded to construct-only (its copyright notice forbids feeding the full text to AI
tools: never open that PDF in a session).
`review.html` + `review/` implement "the review as reproducible software": data CSVs,
`review/build.py` (stdlib; `--import-charting` maps the matrix by Audit status and never
reads outcome measures, key findings, limitations or audit notes), 11 automated checks
(the page is not rewritten while one fails), PRISMA-ScR flow SVG with download, and an
evidence map (chart skill × AI role / level / modality / measurement). Glyph ∩. Since
2026-09-27 (owner's call) the homepage papers band shows it as a third paper tile beside
ACB and MDC: tag "Scoping review · Interim version", → Read more to review.html, OSF as
the small link. Keep that tile's "interim" wording in step with review.json.

**Live site:** https://stephenjia.com/ (custom domain since site#1, 2026-10-08; the old
https://stej20996.github.io/ forwards there; paper pages `acb.html`, `mdc.html`,
`review.html`; `platform.html` is a short Quidence page). **Quidence:** https://www.quidence.com/
(the owner's learning site, separate repo SteJ20996/Quidence, formerly AA01; live by the
owner's account on 2026-10-12). **Qidolab:** https://qidolab.com/ (the owner's puzzle site, separate public repo
SteJ20996/Qidolab, Cloudflare Workers; live by the owner's account on 2026-10-12).
**Repo:** SteJ20996/SteJ20996.github.io (GitHub Pages, publishes from `main`; the custom
domain is set by the `CNAME` file at the repo root, DNS lives on Cloudflare: four A records
`@` → 185.199.108.153 / .109.153 / .110.153 / .111.153 and a `www` CNAME →
`stej20996.github.io`, DNS-only during setup; HTTPS is enforced in Settings → Pages)
**Working branch convention:** feature branches merged to `main` via PR (owner merges).

**Lines in this repo.** Everything below describes the portfolio line (`index.html`,
`acb.html`, `mdc.html`, `review.html` + `review/`, `platform.html`, `README.md`, this
file). The repo also hosts an unrelated line, `local-llm.html`, a single-file local-model
benchmarking terminal that talks to Ollama from the browser; it shares only the design
system. Quidence (§1) and Qidolab (§1a), the owner's two sites, live in their own repos
and are only linked from here. GambitAura (§1b), the owner's game series, lives in its own
repo SteJ20996/GambitAura and is not linked from the portfolio; nor are the owner's other
recent projects (§6, "Other owner projects"). Do not fold these together when reasoning
about any of them.

---

## 1. Quidence (the product line; replaced Delta on the site 2026-10-08, delta#19)

**What it is.** A learning site for mathematics, science and algorithms: 20 courses in five
groups (School Mathematics: Pre-Algebra, Algebra I, Geometry, Algebra II, Basic Logic,
Coordinate Geometry; Further Mathematics: Pre-calculus, Calculus, Statistics, Probability,
Quantitative Reasoning, Linear Algebra, Number Theory, Discrete Mathematics, Game Theory;
Science: Integrated Science 6–10, Physics 1 and Physics 2 Foundations; Computer Science:
Algorithms; Contest Preparation: Contest Problem Solving), plus four cross-disciplinary
projects. Most courses have short lessons, "Test your understanding" check problems with
several parts, and two California-inspired field projects; Probability, Number Theory and
Discrete Mathematics have proof projects instead. Since 2026-12-24 it also offers the owner's
free PDF handouts and practice exams (`handouts/calculus/`, `handouts/statistics/`,
`handouts/linear-algebra/`: 30 handouts and 10 exams with answers, 47 PDFs, copied from the
public repo SteJ20996/College-Math-Handouts; the pages carry the AP® trademark notice).
English only since 2026-11-10 (the Spanish version, added 2026-10-09, was retired).
Quidence checks the fixed parts of an answer and saves calculations, drawings and
explanations for review; it does not verify every written step. Records stay in the
learner's browser; accounts and cloud sync are paused for public testing. Its homepage
links to Qidolab. (From the Quidence repo's CURRENT_STATUS at main 730594a and the live
homepage, both read 2026-12-25; the 2026-10-12 version of this paragraph is in git.)

**Source of truth.** Public repo `SteJ20996/Quidence` (renamed from AA01; a read-only clone
lands at /home/user/stej20996/quidence): `CURRENT_STATUS.md` (the change log, newest first;
`README.md` carries the same log in Chinese), `BRAND_MIGRATION.md` (display brand Quidence;
internal storage keys keep `cluevera_*`; registered domains quidence.com / .app / .org,
`.com` canonical), `LOCAL_ONLY_REVIEW.md`, `PRIVACY_AND_RETENTION_DRAFT.md`. Merges to its
`main` deploy automatically (Cloudflare, `wrangler.jsonc`).

**Hosting.** Canonical address `https://www.quidence.com/` (owner's instruction,
2026-10-08). The owner reported it live on 2026-10-12. Sessions before 2026-12-25 could not
open it (network policy); on 2026-12-25 one could. When the live site and the repo differ,
the live site wins.

**What the portfolio does with it, and nothing more.** The homepage's "What I'm building"
piece (since site#7; §5) and the short `platform.html` page describe Quidence in a few plain sentences and link
to www.quidence.com. **Never embed, copy, mirror or build the Quidence app (formerly AA01)
into this repo**
(owner, 2026-10-08: "目前链接里不要把这个zip里的内容全部放进去，目前先放
www.quidence.com这个链接"). Brand colors for the card (Quidence's palette since
2026-10-12, "mist violet × deep teal"): deep teal #153f44 ground (its header and
theme-color), mint #68e1af accent (its logo accent on dark), primary #15565b, mint surface
#ddf1e8, mist violet page #f3f1f7, coral #b94f3d; contrast pairs in the Quidence repo's
`review/mist-teal-color-contrast-20261012.json`. Until 2026-10-12 the card used navy
#142236 with teal #71ddc5 / #62c4af. Site-copy rules (§5) apply to every word written
about Quidence here: plain language, no em dashes, nothing that reads as a study,
recruitment or data collection.

## 1a. Qidolab (the sister puzzle site; on the homepage since site#3)

**What it is.** "Qidolab · Brain games": 18 hands-on puzzles (water jugs, ring of lights,
coin balance, a counterexample hunt, clock, tiling, bridge, take-away, one-stroke path and
more), each with an optional extra step and an extreme challenge. No timer, hints on
request, progress saved in the browser. English (default), 简体中文, 繁體中文 (Taiwan), and
Español. Tagline copy: "18 brain games. Try a different move, then choose whether to go
further." Footer "qidolab / LITTLE DISCOVERIES". A bridge panel links to Quidence
("Quidence Education"), and Quidence's footer links back.

**Source of truth.** Public repo `SteJ20996/Qidolab` (read-only clone at
/home/user/stej20996/qidolab; `README.md`, `DEPLOYMENT.zh-CN.md`, `branch-content.mjs`,
`welcome.mjs`, `theme.css`), served by Cloudflare Workers from `main`. Facts above from
main a882be9, read 2026-10-12, and still true at main 4bd2fd5 (2026-12-04), which adds a second
collection, Just One More (eight number games at `/2/` and `/next/`), Qidoball · Echo Court at
`/qidoball/`, and optional accounts for ages 14 and up that stay off until their Cloudflare
setup is done. The portfolio describes only the 18 puzzles. On 2026-12-25 a session here could
open qidolab.com (earlier ones could not).

**History in this repo.** Qidolab was first built inside this repo as `qidolab/` through
PRs titled `[qidolab#1]`–`[qidolab#7]` (2026-10-11 to 10-12, playtest, palettes, launch
prep, Taiwan Chinese), then moved to its own repo; `[qidolab#8]` (3d7527f) removed every
copy and retired the stephenjia.com preview addresses. The `qidolab#n` line is closed here
at 8. **Never copy Qidolab back into this repo**; the portfolio only links to qidolab.com.

**Brand colors for the card.** Qidolab's desktop palette: warm cream #f8f5ec ground with
sage #dfe5d8 and apricot #eddfd5 light, warm charcoal #37423c, sage #ccd8c7, apricot
#dfbea2 / #c3a080. Narrow screens on Qidolab itself use midnight #162b4a and lake blue
#b9dfef; its favicon is the Quidence magnifier on navy #142236.

## 1b. GambitAura (the strategy-game series; own repo since 2026-10-28)

**What it is.** 罡曜 GambitAura, a series of small two-player strategy games with open
information, no dice and no timer (first called "NeoChess"; renamed after the owner bought gambitaura.com on
2026-10-28). Live at www.gambitaura.com (found answering on 2026-12-25; gambitaura.com
redirects there): six original games (借路, 轉環, 光路, 日影, 傾盤, 潮汐), each opening solved by
computer before it goes live, and four classics (Hex, Reversi, Gomoku, Nim), in Chinese and
English (its README at main 228cdc6). Game 01 is 借路 Jielu: 5×5 board, two pieces per side, a turn is a
one-square step or moving an empty floor tile next to one of your pieces into a water square
next to the same piece; first piece onto its own flag wins.

**Source of truth.** Repo `SteJ20996/GambitAura` (attach with add_repo; clone lands at
/home/user/gambitaura). Its own `CLAUDE.md` is the project memory: rules, the solver, the
"Aura Noir" design system (dark void, mint #2ef2b5 / coral #ff5f6d auras, gold #ffd166) and the
open decisions. Read it there; do not duplicate it here.

**History in this repo.** `gambitaura#1` (2026-10-28) was built here under `gambitaura/` on
branch `claude/happy-dirac-od45bx`, never merged to main: the 借路 v0.4 rules review, a full
retrograde solve (the v0.4 opening is a forced win for the second player within 22 plies; the
proposed v0.5 opening, water A2 E2 A4 E4, is a theoretical draw), and the first demo.
`gambitaura#2` moved it all to the GambitAura repo with the Aura Noir redesign and removed the
copy from this branch. **Never copy GambitAura back into this repo**; if the portfolio ever
features it, it only links out, as with Quidence and Qidolab.

## 2. The Delta record (retired)

Delta, the Calibration Mirror, and Graph Lab were the portfolio's prototype line from
2026-07 to 2026-10-08: a browser-only adaptive-tutor demo (CBM certainty, silent
behavior channel, misconception-tagged items), Graph Lab's table / chart / figure rooms,
and the metacognitive AI-use training direction (instrumental vs. executive
help-seeking). On 2026-10-08 the owner replaced Delta with Quidence on the site:
`platform.html` became the short Quidence page, `graphs.html` was deleted, the paper
pages' "Delta prototype" links went, and the homepage tile became Quidence. The full
design record is preserved in git: `git show 07937b2:CLAUDE.md` (sections 1, 1a, 1b, 2),
`git show 07937b2:platform.html`, `git show 07937b2:graphs.html`. Those notes may inform
Quidence; none of it is live, and none of it is a dissertation instrument (§3).

## 3. Dissertation linkage (the research framework)

**Source of truth:** the owner's handoff document "学位论文进展总览 / Dissertation Status
Handoff" (dated 2026-09-08, supplied 2026-09-09; kept by the owner, not in this repo).
It supersedes everything recorded here before it: the 2026-08 quantitative design
(withdrawn 2026-09-06, never to be referenced again) and the 2026-09-06 "Delta as
elicitation stimulus" option (superseded: the interview design closed as purely
retrospective). Consult the handoff, or ask the owner, before touching any research
wording.

- **Delta is not part of the dissertation.** It is the product line only: no instrument
  role, no elicitation task, no research mode, no questionnaire, no data sink. The site
  must never suggest otherwise.
- **Working title (provisional, 2026-09-01):** "How Adult First-Year Undergraduates Judge
  That GenAI-Assisted Mathematics Work Is Ready to Submit" (no colon; whether to restore
  "whether" in title and central RQ is an open decision).
- **Phenomenon:** deciding whether GenAI-assisted mathematics work is ready to submit.
  "authorizing / release decision" is a post-analysis researcher metaphor and never
  appears in titles, RQs, recruitment, or coding.
- **Design:** interpretative phenomenological analysis (Smith, Flowers & Larkin, 2022);
  purely retrospective interviews, remote, audio only; optional participant-led,
  show-only artifact elicitation (nothing retained, nothing recorded, no account or LMS
  access, no files). Two contrasting task contexts (geometry proof, statistics
  interpretation), explicitly not comparison groups. Graphicacy is a tool for
  externalizing understanding, not the object of study.
- **Population:** adults (18+), high-school class of 2026, first-time degree-seeking
  undergraduates entering fall 2026, described as a cohort whose secondary-school years
  substantially overlapped with publicly available GenAI. Excludes high-school students
  and anyone the owner has ever taught. If timing slips, the label becomes "Fall 2026
  entering cohort"; never a younger class.
- **Pipeline:** screen roughly 40–60 → consent about 15 → complete and analyze 12–14 →
  committed reporting floor 8–12; every completed interview is analyzed, no typicality
  selection.
- **Construct discipline:** ACB and MDC never appear in RQs, recruitment materials, or
  coding labels; findings are written in experiential language; theory talk is confined
  to Chapter 5; the two preprints are mention-tier only. Time-layer rule: write "came to
  see the earlier submission as not understood", never "had not understood". Nothing in
  the study tests anyone's current understanding.
- **Problem statement:** organized as two issues (Adu & Miles, 2023 alignment): (1) the
  judgment students make at submission is undescribed; (2) the place of their own
  understanding in that judgment is assumed, not examined. Binds to two purpose
  objectives and two research questions.
- **Five distinctions held without presuming separation:** artifact correctness ≠
  completeness ≠ personal understanding ≠ independent reproducibility ≠ readiness to
  submit.
- **Timeline (coarse):** prospectus course through late October 2026; department review
  up to six weeks; chair assigned; proposal defense before IRB (the chair submits IRB);
  interviews likely spring/summer 2027; defense deadline December 2027.

## 4. Compliance decisions (re-derived for the qualitative design)

- Order of operations: prospectus → department review → chair → proposal defense →
  IRB submission by the chair → IRB approval → only then any recruitment. **Nothing that
  resembles recruitment, an interest list, or a signup may appear on the site before IRB
  approval.**
- Human-subjects and RCR training completed 2024-10, valid to 2027-10-05; a refresher is
  planned if data collection runs past that date.
- No recruiting or interviewing anyone the owner has ever taught (methodological reason
  first: such a sample would not resemble real cases; power-dynamics protection second).
- Adults only; no minors, no high-school students.
- Artifact elicitation: participant-led, optional, show-only; the researcher keeps
  nothing; no prompts, assignments, feedback, or grades collected; no permissibility
  questions; refusal to show is never data; displayed material never enters the audio.
- Participant data are handled with GenAI fully excluded.
- The former opt-in research mode / questionnaire / Qualtrics / Cloudflare data path is
  withdrawn with the quantitative design. The site collects nothing and must stay that way.

## 5. Working agreements

- Two design systems since 2026-08-24 (owner's choice, delta#9). Portfolio pages
  (`index.html`, `acb.html`, `mdc.html`) use the graphite-indigo "broadsheet bento"
  system: ink #16181e, paper #f3f4f6, accent #31548e; one-viewport sheet of
  hairline-ruled tiles (flex-wrap, gap 1px over a rule-colored ground); a zoom control
  (0.8x-1.6x, five steps, persisted in localStorage key `yj-zoom`) whose buttons sit in
  the sticky contact strip's reserved left padding so they never cover text (since site#11 in a
  dock there, with the Background button right below them; see "Background picker"); reflow on
  zoom is 5 tiles -> 4+1 -> 3+2; glyph family ∫ (home; since site#7 the animated ∫ mark
  below), Q (Quidence), ∴ (Qidolab), ∅ (ACB),
  ≠ (MDC), ∩ (scoping review, `review.html`); Δ retired with Delta.
  Homepage since site#7 (2026-10-30; owner: "做一個大膽的，直接把我的名字資訊加上積分符號放在
  最中間，然後周圍一圈都是我的經歷和我的作品", then, of the result, "this is good enough"): two
  layouts in one file, and the content appears in both, so **a copy change must be made twice**
  (the orbit's piece or panel, and the sheet's tile). Since site#8 the orbit's panels also carry
  more than the sheet (desktop only, owner's ask); that extra lives only in the panels.
  Computers (a mouse, 1101px+ wide and 640px+ tall; the script sets `html.ob-on` from that
  one media query) get the orbit, `div.ob`: the ∫ mark, name, line and tagline in the middle,
  and eight glass pieces on an elliptical ring. Each piece has a glyph badge, a mono label, a
  serif title and one plain sentence of summary, about the same length for all eight (owner:
  "每個板塊裡面文字佔比差不太多"; 118 to 128 characters of title plus summary). Clockwise from the
  top: What I'm building (∴ + Q), the three papers down the right (∅ ≠ ∩), 04 Education at the
  bottom, then 03, 02, 01 up the left. Tab and panel order is building, 01 to 04, then the papers.
  Clicking a piece detaches it from the ring: its frame grows into a large panel on the left
  (owner asked twice for it larger, +20% then +15%: about 1006×612 at 1280×720, at most 71rem
  wide). Panel content since site#8 (owner: "顯示文字太少，可以多一些篇幅去描述我的這個產品或者經歷，
  重點字可以用其他顏色標注…別用大紅色，可以使用藍色，紫色，金色"): the homepage copy verbatim,
  with key words coloured (blue #284a80, violet #5a3d9a, a gold highlighter stroke
  rgba(226,176,52,.45) under dark text, gold text #6e4e0c for years and labels, and each site's
  own colour for its name), plus: for What I'm building, a framing paragraph and four points per
  site taken from §1 and §1a; for About, a strip of four facts (Teaching, Studying, Building,
  Writing: "Two preprints and a scoping review"; a "Based in" fact was dropped in site#10 with
  the address); for Teaching and Education, a
  short paragraph beside a gold timeline; for Research, the two questions beside the three
  papers; for the papers, the paper pages' own paragraphs, verbatim (ACB's three ways and "What
  decides whether it happens", MDC's three conditions and "Why the usual explanations miss it",
  each one's "sibling construct", the review's Venn text and three fact chips), with Read more,
  the preprint link and its status in the panel's footer. New sentences drafted then, for the
  owner to rewrite at will: "I build two small websites around that one idea, and each links to
  the other.", "In every room I look for the same thing…", "Two questions run through my work at
  Westcliff University.", "The research on this page is part of it." No new dissertation wording
  was added (§3). Panels must fit without scrolling: a short one grows its own type up to 1.3×
  (CSS `zoom` on hero and body, set by the script) to fill the frame; one that still overflows
  fades at its bottom edge. The other seven
  and the hub fly to a round dial at the bottom right (owner: "保持圓狀"; 13.5rem: glyph badges on
  a circle around a small mark and name, a dashed circle on the empty slot, and one label above
  the dial naming whatever badge the pointer or keyboard is on, because a dial that small has no
  room for captions). Clicking a badge switches pieces, the hub or "Overview ✕" or Esc returns,
  ← → step, `#acb`-style hash links open a piece, focus moves to the panel heading and back,
  reduced motion stops all movement. The script fits the type size to the window (12 to 28px on
  `--obfs`, which overrides the zoom buttons; they are hidden there; 21px until site#8) and
  positions everything in px. The centre (site#8, owner: "中間區域的字可以大一點，佔橢圓的60-70%面積")
  is scaled by the script until its mark and text lines fill about 60 to 68% of the glass disc,
  stopping before any line leaves the disc or touches a piece (59 to 63% from 1280×720 to
  2560×1440; name about 52px on a 2000px-wide screen). Speed (site#8, owner: switching felt
  "卡頓"): moves take 580ms (820ms before), one open piece to another 420ms, panel text rises in
  sooner, and nothing that changes size runs a live blur: the open panel and the flying pieces
  drop `backdrop-filter`, and the disc travels by `transform` while the overview track and the
  dial's ring stay put and cross-fade. Pieces move by the `translate` property so the hover `scale` grows them in place (with
  `transform` the scale would also scale their offset and they would jump away from the
  pointer). Check any change with `node tools/orbit-check.mjs` (every piece open at seven
  computer sizes; the sheet on touch sizes) and the contrast floor below.
  Phones, iPads and narrow windows get the sheet: the masthead has the mark (7.2rem) beside the
  name, then the vision block ("→ · What I'm building", the lead sentence "I want students to
  see their own thinking, not just their answers.", and two cards in each site's colours: cream
  Qidolab "The playful start: 18 small puzzles with no timer, where a wrong move is just a new
  try." and deep-teal Quidence "The next step: courses where you test what you understand and
  keep your work to look back on." (site#12 removed "In English and Spanish.")), then the papers
  band, then 01 to 04.
  The vision sits beside the name when the masthead is wider than 66rem (container query) and
  stacks below it otherwise.
  The role line over the name, in both layouts (site#10, 2026-10-30, owner: "增加一個類似於學習內容
  創作者的身份，把我的地址Walnut, CA删去"): "Math Teacher · Doctoral Student · Learning Content
  Creator". No location appears anywhere on the homepage. Each role is a `span.role` kept whole
  (`white-space: nowrap`) so the line breaks only between roles; in the sheet the third role may
  break once, before "Content Creator" (a 393px phone shows four lines), and phones 340px or
  narrower break freely, because a whole role there would push the name column past the card. In
  the orbit the line never wraps and may run wider than the hub's box (negative side margins);
  the hub fit measures the text itself, so it still clears the pieces.
  The ∫ mark (site#7): a fixed Times-style ∫ outline (taken from Liberation Serif, SIL OFL) with
  two dashed elliptical rings turning opposite ways (40s and 60s a turn) and a dot running each
  ring (SMIL `animateMotion`), all slowed by `--k: .6`; the owner's pick among the demos was
  "慢版C++特大" (ring variant C++, viewBox 400). Colour #284a80.
  Before site#7 (in git at 58c7fbf): the main band's fifth slot was `div.sites`, two opaque
  brand cards (site#3); the masthead held the vision block with two pill buttons (site#5) and,
  until site#6, a decorative ∫ circle, which on the photo lost its rings and was removed.
  The rest of the portfolio stays graphite-indigo. With three paper tiles,
  laptop-height screens (861px+ wide, 1000px or less tall since site#3; 940px before) hide
  the About tile's closing aside (`.about p.dim`) so the sheet still fits one screen where a
  computer-sized window gets it; the 820px compact mode is otherwise unchanged.
  Photo ground on the homepage only (site#2, 2026-10-09, at 50% tiles; site#3 took it to 25%
  after the owner asked twice for more of the photo; site#4 tried 38% on computers and 60%
  on phones, and the owner then asked for "the background transparent as before"
  (2026-10-13), so it stays at 25% everywhere and clarity comes from the text alone): the
  chosen background's photo (site#11, see "Background picker" below; through site#10 it was the
  owner's own Tunnel View photo, IMG_6641, as `assets/yosemite-light.webp`, in git at b917d69) sits in a
  fixed `body::before` layer (not `background-attachment: fixed`, which iOS Safari ignores).
  The tiles are glass: paper at 25% over `backdrop-filter: blur(16px) saturate(.9)`, on
  every screen size, hairlines drawn by a 1px box-shadow because the sheet ground is
  transparent; the contact strip is at 96% (was 86%; bold text scrolling under the sticky
  strip showed through on phones), and any tile rule must exclude it with `:not(.foot)`; the
  Quidence tile stays opaque. Three things keep the text readable on so little paper: a
  1px paper-coloured edge on every letter inside the paper tiles and the contact strip
  (`text-shadow: 0 0 1px`, paper at 95%; watermark glyphs excluded), dark bold homepage
  text (`--body` #20242b, `--muted` #30353f, `--accent` #284a80; tile paragraphs, small
  lines, paper subtitles, research notes and the masthead line at 700, Instrument Sans's
  heaviest, plus a 0.2px `-webkit-text-stroke`; job and research titles 700 + 0.3px stroke;
  the DM Serif headings, which have one weight, + 0.45px stroke; mono labels, years, links,
  paper tags and the contact strip in JetBrains Mono's real 800. Instrument Sans loads as the
  variable 400..700 range and JetBrains Mono as 400/500/700/800. Note `.tile p` outranks
  `.tile-label`, so label weights must be set with `.tile .tile-label`; before site#4 the
  labels got 600 that way and the browser faked it from the 500 file. The paper pages keep
  #454a54 / #737a86 / #31548e at 400), and, through site#10, the
  image file itself: full colour, shadows lifted (gamma 0.65), blended 6% toward paper, plus an
  extra blend toward paper rising to 36% over the lower 55% of the frame so the dark forest
  never sits behind text, then a 0.8px blur. Since site#11 the photos are unprocessed and each
  background carries a paper veil in CSS instead (see "Background picker"). Fallbacks: tiles go to 90% without
  backdrop-filter support and to 94% under `prefers-reduced-transparency`. Rule for any change
  here: run `node tools/contrast-floor.mjs` (headless Chromium; it samples the darkest 5% of
  what sits under the glyph pixels of every text block, halo included) and keep every text
  colour at 4.5:1 or better; after site#4 (worst case, 1280×720, 25% glass) body 9.2, small
  grey 6.9, links and tags 5.2, headings 8.1. site#3 first shipped a 3px glow with lighter text
  (#3a3f49 / #4b5260) at 25%: the owner found it faint and blurry ("文字颜色比较淡比较糊",
  then "请再降低一点背景的透明度並且把文字變得更清晰一點", 2026-10-12), so site#4 cut the
  glow to 1px, darkened the text, dropped
  `-webkit-font-smoothing: antialiased` from the homepage (on macOS it thins the strokes;
  the paper pages keep it), and, after "文字請再加粗一些" and then "still very unclear, i
  want the words much more bold" (2026-10-13), set the text bold as above. (The bolder text
  needed room at 1440×900; site#4 shrank the masthead circle for that, and site#6 removed the
  circle altogether.) Do not bring
  back a wide glow, do not make the glass less see-through, and do not go back to lighter
  weights without the owner asking. The owner did ask, for computers only (site#9,
  2026-10-30: "電腦版介面上除了標題和著重強調的詞句之外，正文部分可以不用粗體"): in the orbit,
  body text (piece summaries, the hub's tagline, panel paragraphs, list and card text, fact
  chips) is regular 400 with no stroke; titles, mono labels, buttons, years, list-item
  headings, the coloured key words and site names stay bold. The sheet keeps its bold text.
  The site#2
  recipe (50% tiles, no halo, gamma 0.55 / 25% wash) is in git at 00fe32a.
  The 25% rule is for the sheet's tiles. The orbit's pieces (site#7) float on the photo with no
  sheet behind them and carry summaries, so they hold more paper: a 70% to 50% gradient over
  `blur(16px) saturate(1.15)`, the open panel 93% to 86% (no blur since site#8), the hub on a
  58% to 34% glass disc, the same dark text and 1px edge (its body text regular since site#9,
  see above). The owner approved that look on
  2026-10-30. Since site#7 the contrast tool checks both layouts (orbit overview, open pieces,
  the sheet at iPad and phone sizes; since site#8 also About, Teaching and the review open, and
  the coloured words); worst case after site#8: the hub's small accent hint 4.80, piece labels
  6.8, gold text 5.5, the Qidolab card's highlighted words (#7d4f30) 5.7, summaries 11.0, the
  sheet as before. Gold as text must stay #6e4e0c or darker (#8a6418 measured 3.9:1).
  Background picker (site#11, 2026-12-04; owner: "背景圖片還是試試高清一點的壯麗河山圖片 幾種背景可以選擇
  選擇按鈕就放在放大縮小按鈕下方"): six backgrounds in two groups, each picked by the owner from
  numbered sheets of Wikimedia Commons photos 3840px or wider. Landscapes: Yosemite, Tunnel View
  (the default; Dllu, CC BY-SA 4.0), Haizi Mountain, Sichuan (Zhangzhugang, CC BY-SA 4.0), Robson
  Valley, British Columbia (Jakub Fryš, CC BY-SA 4.0), Vang Vieng, Laos, the sea of clouds from
  Mount Nam Xay (Basile Morin, CC BY-SA 4.0), Mount Shasta over Lake Siskiyou (Radomianin, CC BY-SA
  4.0). Space: the Southern Pinwheel Galaxy, M83 (NASA, ESA and the Hubble Heritage Team, public
  domain). Turned down along the way: Li River, Zhangjiajie, Kirkjufell, the national-park sheets
  (Grand Teton, Zion and more), other telescope images, and space scenes rendered in code (the
  owner preferred others' work: "還是參考一些別人的優秀作品吧"). Never use fan art or studio or
  artist concept art without permission. Files in `assets/bg/`: `<id>-desk.webp` 2880px wide (q74),
  `<id>-phone.webp` a 9:16 crop at 1080×1920 (q64; phones see it behind blurred glass),
  `<id>-thumb.webp` 320×200 for the panel; Wikimedia serves thumbnails only at its standard
  widths (3840 is the largest) and refuses originals to scripts. CC BY-SA asks for a credit and
  share-alike: the panel shows each photo's credit with links and says the resized and cropped
  copies carry the same licence. The choice is kept in localStorage `yj-bg`; `?bg=<id>` shows one
  background for a visit without saving it (the checks use it; ids are letters and digits). A
  script in the head always sets `html[data-bg]`, so every background, the default included, is a
  set of CSS variables in the photo-ground block of `index.html`: its file, its framing, and a
  paper veil over the photo that rises toward the bottom on the sheet and stays light in the orbit,
  where the pieces carry the paper. Unprocessed photos are darker than the old pre-lightened file,
  so in the orbit the centre wash is .5 and the disc under the name .66 to .5 (Yosemite .7 to
  .58). The space background is darker again: there the sheet tiles hold 50% paper, the orbit
  pieces 80% to 68%, the disc .82 to .64, and the dashed rings turn light. The button: on
  computers a "Background" pill at the orbit's bottom left (it steps aside while a piece is open,
  and the ring fit treats it as an obstacle); on iPads and narrow windows it sits right below the
  − + zoom buttons, both in a dock at the contact strip's left (so the strip grew from one line to
  two: 60px, or 52px on laptop-height screens; on short screens, 820px or less, a smaller dock and
  slightly tighter padding keep an iPad in landscape on one screen as before); on phones an icon
  button on the strip's second line, before the copyright. One panel serves all three, opened
  above its button (and above the zoom buttons): thumbnails with names and places, then the
  credit line; Esc, ✕ or a click outside closes it. Contrast after site#11, all six backgrounds
  (`node tools/contrast-floor.mjs index.html 4.5 all`): every text colour 4.5:1 or better; the
  worst are the small accent links ("Read more", paper tags) on the iPad sheet, 4.63 (Vang Vieng)
  to 4.71 (Haizi Mountain), and the orbit's hint under the name, 4.68 (Robson Valley); M83 5.16
  (an end-to-end test also chose every background on a computer, an iPad and a phone, reloaded,
  and found the choice kept and the zoom buttons working). Run that, and
  `node tools/orbit-check.mjs`, after any change to a background, a veil or the glass.
  Type scale (site#3, 2026-10-09, owner's ask: a little larger on computers, unchanged on
  phones): the homepage root font is `--base-fs`, 16px on phones, 17px on desktop
  (min-width 861px) and 14.5px in the compact tier (desktop, 820px or less tall; it was
  13.5px). The zoom control multiplies `--base-fs` (`calc(var(--base-fs) * z)`), so every
  tier keeps its own steps (on the sheet; the orbit sizes its own type, see above). The laptop tier (861px+ wide, 1000px or less tall) tightens tile
  and masthead padding so the larger type still fits one screen at 1440×900, 1536×864 and
  the 1470×956 / 1512×982 MacBook sizes. Any tier that re-pads `.tile` must use
  `.tile:not(.foot)`: the contact strip is a tile too, and its 6.2rem left padding is what keeps
  the zoom buttons off the email (the compact tier had this bug until site#3);
  the paper pages keep their 16px root.
  `platform.html` is a short Quidence page in the portfolio chassis (kept so old links
  land somewhere); `local-llm.html` keeps the original warm-paper terracotta system.
  Fonts are shared across all systems; the section-numbering pattern continues.
- Owner copy rules (2026-08-24): no em dashes anywhere in site copy (en-dash ranges like
  K–8 are tolerated); no phone number publicly listed on the site.
- Research-wording rules (2026-08-24, owner's 99-guideline revision doc, delta#13).
  Site self-description must not pre-state study conclusions: process wording only
  (banned in自述: "misjudge", "often wrongly", "poor judge"-style assertions about
  learners; use "come to judge" / "experience judging"). "AI-native" and first-cohort
  claims are retired from site copy; published paper titles, subtitles, abstracts and
  citations are historical text, verbatim, never edited. The prototype "estimates"
  understanding, never "diagnoses"; no behavior-vs-self-report opposition anywhere on
  the site (the dissertation itself is interview/self-report research). "calibration"
  stays out of the dissertation research-line description (the study measures perceived
  understanding, not calibration accuracy) but remains valid inside the Delta product
  context (Calibration Mirror, CBM machinery).
- Plain-language rule for all site copy (2026-09-09, delta#14, at the owner's request):
  write for a general reader. A technical term appears only next to an everyday
  explanation (e.g. the scoring is described plainly, then "the method is called
  certainty-based marking" in parentheses). Adopted from the owner's 99 writing rules for
  site use: no "rather than" (say it plainly or use "instead of"), short everyday words
  over Latinate ones, one idea per sentence, no em dashes. The demo's report strings and
  button labels count as site copy; the engine's item labels and key-idea labels are
  content and may keep mathematical vocabulary.
- Bilingual (EN/中文) heuristics for anything that reads student text.
- Item traps must map to *named*, literature-plausible misconceptions.
- Test every demo change end-to-end in headless Chromium (Playwright at
  /opt/node22/lib/node_modules/playwright) before committing.
- Owner merges PRs themselves; Pages deploys from `main` (~1 min; hard-refresh or `?v=N`
  to bust cache).
- Commit style: descriptive multi-paragraph messages explaining the pedagogy/method
  rationale, not just the diff.

**Work references (adopted 2026-08-24).** GitHub's PR/Issue counter is repo-global and
cannot be reset or namespaced, so it is an internal serial only — never a work reference.
The canonical reference is `<line>#<n>`, counted separately per project line:
- `delta#n` — the Delta line (`index.html`, `platform.html`, `CLAUDE.md`); closed at
  `delta#19` (2026-10-08, the PR that replaced Delta with Quidence on the site)
- `site#n` — the portfolio line from 2026-10-08 on (`index.html`, `acb.html`, `mdc.html`,
  `review.html` + `review/`, `platform.html`, `README.md`, `CLAUDE.md`); starts at `site#1`.
  Assigned: `site#1` = PR #21 (CNAME for stephenjia.com, 2026-10-09); `site#2` = homepage
  photo ground (2026-10-09); `site#3` = glass tiles at 25% with text halo, larger desktop
  type, and the Quidence + Qidolab sites slot (PR #31, merged 2026-10-12); `site#4` = crisper,
  darker, bold homepage text on the same 25% glass, sticky contact strip at 96%
  (PR #32, merged 2026-10-13); `site#5` = vision block for Quidence and Qidolab in the
  masthead (PR #33, merged 2026-10-13); `site#6` = masthead circle removed, vision beside or
  stacked by the masthead's own width (PR #35, merged 2026-10-30); `site#7` = the homepage as an
  orbit on computers (eight summary pieces around the animated ∫ mark; a piece opens into a
  large panel, the rest gather in a round dial) and a tidier sheet on phones and iPads, plus
  `tools/orbit-check.mjs` (PR #36, merged 2026-10-30); `site#8` = the orbit's centre scaled to
  fill about two thirds of its disc, faster moves, and fuller panels with coloured key words
  (desktop only; PR #37, merged 2026-10-30); `site#9` = regular-weight body text in the orbit,
  bold kept for titles and key words (desktop only; PR #38, merged 2026-10-30); `site#10` = the
  role line becomes "Math Teacher · Doctoral Student · Learning Content Creator" in both layouts,
  and the address (Walnut, CA) leaves the homepage (PR #39, merged 2026-10-30); `site#11` = the
  background picker: six HD backgrounds (five landscapes and the M83 galaxy) with a Background
  button below the zoom buttons, in both layouts (PR #40, merged 2026-12-04); `site#12` = Quidence
  facts brought up to date: English only (its Spanish version went on 2026-11-10), the orbit
  panel's course line "Courses from Pre-Algebra to college math, plus science, algorithms and
  contest problem solving.", and `platform.html`'s twenty courses in five groups (2026-12-25)
- `qidolab#n` — Qidolab built inside this repo (2026-10-11/12); closed here at `qidolab#8`,
  which moved it out (§1a)
- `llm#n` — the local-llm terminal line (`local-llm.html`)
- `gambitaura#n` — the GambitAura game series (§1b). `gambitaura#1` = 借路 v0.4 rules review,
  solver and first demo, built here (2026-10-28); `gambitaura#2` = move to the SteJ20996/GambitAura
  repo with the Aura Noir redesign. The counter continues in that repo.

Every PR title carries its reference as a `[line#n]` prefix. Already assigned: PRs #1–#8
retitled `delta#1`–`delta#8`; PR #9 is `llm#1`. Before opening a new PR, find the highest
`[<line>#n]` used on that line and increment it — do **not** derive the number from
GitHub's. A new project line starts its own counter at 1.

## 6. Open threads (update as they resolve)

- GambitAura (§1b): live at www.gambitaura.com; its open decisions are tracked in its own
  repo's CLAUDE.md. Whether the portfolio links to it is the owner's call (recommended on
  2026-12-25 as a link-out; see the next item).

- Other owner projects (read-only scan of the repos pushed since 2026-10, done 2026-12-25 at the
  owner's request: "扫描他们 并决定哪些可以写进我的主页/resume"). Recommendations, waiting on
  the owner's choice and on the homepage structure redesign (demo options A to D sent
  2026-12-04; new items go in with it, site#13 or later):
  homepage and resume: the free handouts (SteJ20996/College-Math-Handouts, live on Quidence,
  §1) and GambitAura (§1b);
  a short games item on the homepage plus a resume entry: SteJoy / 長風, the owner's game
  studio at stejoy.com (the 寫意 Xieyi series: 墨畫蒼生 InkWild, coming to Steam, and 力透紙背
  Through the Page, both with free web demos; the site has five languages; repos
  SteJ20996/SteJoy, Qidofun_Xieyi_MoHuaCangSheng, Qidofun_Xieyi_LiTouZhiBei);
  resume only: RoadTrip Butler (roadtripbutler.com, a free road-trip planner;
  SteJ20996/RoadTripButler);
  not yet: 觀星者之屋 The Stargazer's House (SteJ20996/Escape_Room, no public address), 燈下無明
  (Xieyi game 4, v0.1, not public), and the Wealth Builder & Insurances company site and client
  portal (SteJ20996/Wealth-Builder-Insurances-WBI, WBI-WebDevelop/WBI_Login): client work for a
  real firm, never on the homepage, on a resume only with the client's consent and never with
  the portal's address. Skipped: Qidofun_Xieyi_RenJianChenShi (empty), MoHuaCangSheng_test (a
  test copy), AMS562_ScientificProgrammingInCpp (2022 coursework). The session's draft copy
  follows §5; its resume drafts name the owner's role and list AI-assisted development, since
  the repos were built with AI coding help. As with Quidence and Qidolab, none of these is ever
  copied into this repo; the portfolio would only link out.

- Field-period rules from the 99-guideline doc (recorded now, execute at IRB package
  stage): recruitment page as a standalone /study.html with experience-near language
  only (no ACB/MDC/baseline/discordant/misjudge/calibration/integrity/cheating terms);
  during fieldwork, no prominent homepage link to it and no paper/prototype links from
  it; no signup form, interest list, or email collection anywhere before IRB approval;
  participants' residual exposure to the site is not probed in interviews, it goes to
  the reflexivity log and limitations.

- Dissertation pending decisions live in the owner's handoff document (§10 there, 16
  items as of 2026-09-08: title/RQ "whether", compressing to two RQs, purpose rewrite,
  interview window, eligibility details, GenAI-involvement threshold, geometry/statistics
  balance, ACB/MDC naming in the framework week, Chapter 2 lineage, perceived vs
  demonstrated understanding, IRB confirmations, protocol consistency, and several
  editing items). None of them touch the site.
- Unmerged branch `claude/supervisor-skills-thesis-setup-i01ig8` (2026-09-06) carries a
  CLAUDE.md rewrite that the 2026-09-08 handoff has since superseded, plus roughly 15k
  lines of Supervisor-Skills. Owner to decide: merge (then this file's §3/§4 win), rebase,
  or drop.
- Scoping review page: live as an interim version and carried on the homepage as a paper
  tile (2026-09-27). Still open: Jiarui Xu, as co-author, and the chair should know the
  interim counts are public. Data follow-ups the build already flags: CNKI and Airiti search
  strings are paraphrases (verbatim copies from screenshots pending); ACM's recorded
  string (title/abstract/keyword) differs from the executed full-text "Anywhere" run;
  S002's charted reference lacks its DOI (10.1016/j.compedu.2025.105322). Not in the
  data, for the owner to classify: the screening kickoff's agreement rule (≥75% raw
  agreement on a 20-record pilot) differs from protocol §3.5 (Cohen's κ ≥ .70 on a 10%
  subsample), which §5.1 lists as a substantive amendment needing an OSF update.
- Quidence and Qidolab hosting: the owner reported both live on 2026-10-12. The portfolio
  links to both (the homepage's "What I'm building" piece and vision block, `platform.html`,
  README). Sessions before 2026-12-25 could not open either address (environment network
  policy), so the cards' wording came from each repo's main branch; on 2026-12-25 both opened,
  and site#12 checked the Quidence copy against the live homepage. If a live site drifts from
  its repo, the card follows the live site.
  This repo never hosts or copies Quidence or Qidolab content (owner, 2026-10-08; §1a).
- stephenjia.com: domain bought on Cloudflare (2026-10-08); zone active (DNS setup
  "Full"). site#1 (PR #21, opened 2026-10-09) adds the `CNAME` file and switches
  README/CLAUDE.md to the new address. Order that avoids downtime: Cloudflare records first (see the Repo line), then
  merge site#1, then GitHub Settings → Pages: wait for "DNS check successful", tick
  "Enforce HTTPS" (certificate can take up to a day). Optional afterwards: verify the
  domain under the account's Pages settings (prevents takeover); Cloudflare Email Routing
  for a you@stephenjia.com forward; turning on the Cloudflare proxy (orange cloud) only
  with SSL/TLS mode "Full (strict)". Content inventory lives in the owner's Claude Doc
  "stephenjia.com 内容整理".
- Footer padding on the paper pages (fixed in site#3): their compact tier re-padded `.tile`,
  which wiped the contact strip's reserved left padding and put the first footer link under
  the zoom buttons at 1280×720 and 1366×768. All four now use `.tile:not(.foot)` and give
  `.foot` 7rem there; any new page in this chassis must do the same.
- Homepage photo ground (site#2, site#3): the paper pages (`acb.html`, `mdc.html`, `review.html`,
  `platform.html`) stay plain graphite-indigo on purpose; the owner asked for the homepage.
  If it is ever extended, reuse the recipe and the contrast floor recorded in §5.
- Delta is retired on the site (2026-10-08, delta#19); its design record stays at commit
  07937b2 (§2). The project's own name remains SteJ Delta Project (STEJDP) in the
  aliases so the owner's references keep routing here.
