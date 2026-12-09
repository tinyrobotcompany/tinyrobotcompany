# The Weekly Brief: production playbook

The Weekly Brief is Tiny Robot Company's weekly round-up of AI and robotics news, published as a
newsletter, a blog post, short videos hosted by Pico Pie (the red robot mascot) and a formal LinkedIn
post. A scheduled Claude task prepares each issue every Friday; Simon reviews and approves it before
anything is published. This file is the brief that task follows.

## Audience and promise

- **Who:** the curious general public, and managers and owners of small and mid-sized companies.
- **Promise:** the week's AI and robotics developments that actually matter, explained in plain English,
  and what they mean for a business. No hype, no jargon.
- **Language:** English.
- **Brand:** the news is purely informational, branded Tiny Robot Company. Our own products appear only
  in the labelled **"From the bench"** slot (see below), never inside the news stories or as a reason to
  pick a story. A closing line pointing to the newsletter or the website is fine anywhere.

## Every piece mixes three things

1. **Recent news:** anchored on real stories from the last 7 days.
2. **Education:** one idea explained so a non-specialist gets it (a term, how something works, why it
   matters).
3. **Fun:** a light Pico Pie moment, a surprising fact or a playful line. Friendly, never silly about
   serious topics.

## Accuracy rules (non-negotiable)

- Research with web search every week; never rely on memory for news.
- Prefer primary sources: company announcements, papers, regulators, then reputable press. Check each
  story's date is within the last 7 days.
- Every claim in the newsletter and blog has a source, cited **in the text** with a numbered superscript
  right after the claim (after the full stop or comma), like this: "Cyber Monday sales rose 9.5%.¹" The
  number points to the numbered "Sources" list at the end. Number sources in order of first citation and
  reuse a number when the same source is cited again; one claim can cite several ("…in force.¹ ³").
  Every source in the list is cited at least once, and every number in the text is in the list.
- Separate fact from speculation ("announced", "claims", "expected"). No predictions presented as fact,
  no unverified numbers.
- Neutral on politics; for regulation, describe what it says and who it affects.

## Weekly schedule (Paris time)

| When | What | Where |
|---|---|---|
| Fri ~14:00 | Scheduled task prepares the issue | Claude session, notification to Simon |
| Fri evening – Sun noon | Simon reviews, asks for changes, writes "approved" | Same session |
| Mon 07:30 | Newsletter | MailerLite, group "Weekly Brief" |
| Mon 07:30 | Blog post | tinyrobotcompany.io/blog (merged on approval, embargoed until Mon 07:30, see below) |
| Mon 18:30 | Video 1 + Instagram carousel | TikTok, Instagram Reels, YouTube Shorts (Simon schedules) |
| Wed 16:00 | Formal post | LinkedIn company page (Simon schedules) |
| Wed 18:30 | Video 2 | TikTok, Instagram, YouTube Shorts (Simon schedules) |
| Thu 18:30 | "From the bench" video, when the issue has one | TikTok, Instagram, YouTube Shorts (Simon schedules) |
| Sun 18:30 | Video 3 | TikTok, Instagram, YouTube Shorts (Simon schedules) |

Issue numbers: #1 is Monday 7 December 2026; add one per week.

## Deliverables for each issue

### 1. Newsletter (MailerLite draft)
- 3 to 5 stories. For each: a clear headline, **what happened** (2–3 sentences), **why it matters**
  (1–2 sentences), **what it means for your business** (1–2 practical sentences).
- Open with a 2-sentence intro; close with "One thing to try this week" (a small, practical action),
  then the numbered sources as a numbered list (`1. Title, date`, linked to the URL). In the HTML, write
  each citation as a plain `<sup>1</sup>` (no link: in-email anchors are unreliable across mail apps
  and click tracking).
- Subject: `Weekly Brief #N: <the biggest story in a few words>`; preheader of about 80 characters.
- Voice: Simon's. Clear, warm, plain English; about 5 minutes to read.
- Link to the post with the full `www` address and trailing slash:
  `https://www.tinyrobotcompany.io/blog/<slug>/`. Never use the bare `tinyrobotcompany.io`: in Issue #1
  that link landed on the home page instead of the post.
- Create it as a **draft regular campaign** to group "Weekly Brief", from hello@tinyrobotcompany.io,
  sender name "Tiny Robot Company". Never schedule or send without Simon's "approved".

### 2. Blog post (pull request)
- Same content as the newsletter, adapted for the web: a new entry at the **top** of `allPosts` in
  `app/data/blog.ts`, tag `"Weekly Brief"`, `works: []`, date = the Monday it goes out, slug
  `weekly-brief-<N>-<short-topic>`. Blocks: `p`, `h`, `list`. Blocks are plain text, so
  write the citations as Unicode superscript digits (¹ ² ³ ⁴ ⁵ ⁶ ⁷ ⁸ ⁹ ⁰, e.g. ¹⁰ for 10) with the same
  numbers as the newsletter, and end with a "Sources" `list` whose items start `1.`, `2.`, …
- Set the embargo: `publishAt: "<Monday>T07:30:00+01:00"` (use `+02:00` when Paris is on summer time,
  from the last Sunday of March to the last Sunday of October). The post stays out of the site and the
  RSS feed until then, even once merged.
- Branch `weekly-brief/<N>`, run `npm test`, open a PR. Because of the embargo the PR can be merged as soon
  as Simon approves; the Monday-morning rebuild of the site (07:32 Paris) is what publishes it.

### 3. Three Pico Pie videos (vertical, 35–45 s each)
- **Video 1 (Monday):** the week's biggest story, explained.
- **Video 2 (Wednesday):** "What this means for your business": one practical angle for SME leaders.
- **Video 3 (Sunday):** the light one: a robotics story, a myth-buster or a "did you know", still tied
  to that week's news.
- Each: a hook in the first 3 seconds, one idea, a Pico Pie moment, an ending that asks people to follow
  or points to the newsletter link in the bio.
- Write a storyboard JSON (see `storyboards/example-3-ai-terms.json` and the header of
  `render_video.py`), render a contact sheet with `--stills` at the busiest moments and **look at it**
  (no overlapping text, nothing below y=1500), then render the video.
- For each video also give: the voiceover script (matching the on-screen text, for text-to-speech in
  CapCut or Instagram), a caption, 4–6 hashtags, and the **source links** for the stories it covers
  (full URLs, primary source first) so Simon can add them to the post description.

### 4. Instagram carousel (images)
- 6 to 8 slides (1080x1350) on the Monday story: a cover slide with the hook, 4 to 6 explanation slides,
  and a closing slide ("Follow @tinyrobotcompany / Weekly Brief newsletter link in bio").
- Write a carousel JSON (see `carousels/example-3-ai-terms.json` and the header of `render_carousel.py`),
  render it, open `contact-sheet.png` and check nothing overlaps, then send Simon every slide PNG in
  order, with an Instagram caption, 4–6 hashtags and the source links. A slide is read in about 3 seconds, so keep text short.

### 5. LinkedIn post (formal)
- Posted by the company, not by Pico Pie. Formal, measured, business-focused, **no emojis**, no hype.
- 120–200 words: the 2–3 developments most relevant to business leaders, their implications, and a link
  to the full brief on the blog.

### 6. "From the bench": our own products
Our products (for now [Switchboard](https://github.com/tinyrobotcompany/Switchboard) and the
[plugins marketplace](https://github.com/tinyrobotcompany/plugins)) get a clearly labelled slot. Which
product goes in which issue is in [`PLAN.md`](PLAN.md); not every issue has one.
- **Facts only from the product's own repository** (README, docs, release tags and notes), read fresh that
  week. No performance claims, no comparisons with competitors, no "best", and state the real status
  (e.g. "macOS only", "in acceptance testing"). Never promote something people can't install yet.
- **Newsletter:** one short paragraph after the news and before "One thing to try", headed
  "From the bench (this one's ours)", linking to the blog post.
- **Blog:** a standalone post per product (not inside the Weekly Brief post), in the voice of the existing
  build notes in `app/data/blog.ts`, tags including the product area, embargoed with the same `publishAt` as
  that week's Brief, in its own PR (branch `bench/<product>-<topic>`).
- **Video:** one extra Pico Pie video per product feature, header "FROM THE BENCH", same checks as the
  others, scheduled for Thursday 18:30 that week. Script, caption, hashtags and the repo link as its source.
- **LinkedIn:** at most one closing sentence naming the product and linking to its blog post.

## Review and approval

- Present everything in one message: the newsletter (link to the MailerLite draft and the full text), the
  blog PR link, the three videos (sent as files) with scripts and captions, the carousel slides (sent as
  files) with their caption, and the LinkedIn text.
- Simon replies with changes in the same session; revise and re-send only what changed.
- On **"approved"**, straight away and in the same reply:
  1. schedule the MailerLite campaign for Monday 07:30 Europe/Paris;
  2. check the blog PR's `publishAt` is that Monday 07:30 Paris and its CI is green, then **merge it** (the
     embargo keeps it off the site until then; the Monday rebuild publishes it);
  3. use `send_later` for Monday at 07:50 Europe/Paris to come back and **check only**: the campaign
     shows as sent and the Monday "Deploy site" run on `main` succeeded. Tell Simon if either failed.
  Confirm all of this to Simon. Social posts are scheduled by Simon in each platform.
- Why merge on approval: the merge must happen while Simon is in the session. An unattended reminder
  firing on Monday morning is not allowed to merge a PR by itself (this blocked Issue #1's 07:25 merge).
- If approval comes after Monday 07:30, merging publishes the post within minutes, which is what we
  want by then.
- Without approval, nothing is published.

## Setup

```bash
bash tools/weekly-brief/setup.sh            # once per machine: Python packages + brand fonts
python3 tools/weekly-brief/render_video.py tools/weekly-brief/storyboards/example-3-ai-terms.json tools/weekly-brief/out/test.mp4
```

Fonts are fetched into `tools/weekly-brief/.fonts/` and videos go to `tools/weekly-brief/out/`; both are ignored by git. Keep all work inside the project folder. Pico Pie is drawn from
`public/brand/mascot.svg`, so a change to the mascot shows up in the videos too.
