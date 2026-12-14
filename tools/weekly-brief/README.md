# The Weekly Brief: production playbook

The Weekly Brief is Tiny Robot Company's weekly AI and robotics communication: a newsletter, a blog post,
LinkedIn posts, an Instagram carousel and short videos hosted by Pico Pie (the red robot mascot). A
scheduled Claude task prepares each week every Friday; Simon reviews and approves it before anything is
published. This file is the brief that task follows; [`PLAN.md`](PLAN.md) holds the running threads,
known dates and anything prepared in advance.

## Goal and audience

- **Goal:** attract interest that turns into contracts for Tiny Robot Company: **development** (AI and
  regular software), **education and training**, and **AI workshops / use-case identification**. Every
  piece should show real expertise first, then offer one easy way to talk to Simon.
- **Who:** owners and managers of small and mid-sized companies (mainly in Europe), plus the curious
  general public.
- **Promise:** what the big AI shifts actually mean for a 20 to 200 person company, explained in plain
  English by someone who builds with AI every day. No hype, no jargon.
- **Language:** English.
- **Inform first, then one invitation:** the news and explanations stay factual and neutral. Each piece
  ends with **one** call to action that fits the topic, always pointing to **hello@tinyrobotcompany.io**,
  e.g. "Not sure where agents would help in your company? We run short use-case workshops: write to
  hello@tinyrobotcompany.io." In the newsletter, make the address a `mailto:` link. Rotate between
  development, training and workshops. Never promise results, prices or delivery dates.

## The five pillars

Each week has **one main topic**, taken from one pillar and used across every channel (the channels
differ in angle and depth, not in topic). Rotate pillars over the weeks so none is neglected.

1. **Agents at work:** what AI agents can really do in a company, what they cost, how to start.
2. **Control and trust:** guardrails, security, governance, data sovereignty, the EU AI Act and GDPR.
3. **Physical AI:** robots, factories, safety, AI leaving the screen.
4. **AI research, explained:** a paper, model or lab result that matters, made understandable.
5. **From the bench:** our own work as proof we build this ourselves (Switchboard, the plugins
   marketplace, client-style examples). See "From the bench" below.

**Microsoft and Nvidia** are watched every week (see the research process) but get their own
**"Microsoft and Nvidia this week"** section only when they did something worth telling a business
leader about. No filler.

## Weekly research process (do this before choosing the topic)

1. **Trend sheet first.** Build a short ranked list of what the big players talked about most in the last
   7 to 14 days, from their own channels:
   - **Microsoft:** Official Microsoft Blog (blogs.microsoft.com), Microsoft Source / news, Microsoft
     Security blog, Azure blog, devblogs.microsoft.com (Foundry, Agent Framework, .NET, M365 Developer),
     Microsoft Research blog; YouTube: Microsoft, Microsoft Developer, Microsoft Mechanics, Microsoft Azure;
     LinkedIn: Microsoft, Microsoft Developer, Microsoft Azure.
   - **Nvidia:** nvidianews.nvidia.com, blogs.nvidia.com, developer.nvidia.com/blog (robotics), Nvidia
     Research; YouTube: NVIDIA, NVIDIA Developer; LinkedIn: NVIDIA, NVIDIA Robotics.
   - **Also:** other major labs and vendors' own sites when they are in the news, regulators (EU, CNIL),
     reputable press, and trending research (arXiv, lab blogs) for pillar 4.
   - **LinkedIn and YouTube are read in Simon's browser** (the task runs on his Mac with "Require this
     computer"). If no browser is available in the run, say so at the top of the review message and list
     what could not be checked.
2. **Pick the week's topic** from the trend sheet, the pillar rotation and `PLAN.md`. Prefer what is
   both trending and useful to an SME leader. Include the trend sheet (5 to 8 lines, with links) in the
   review message so Simon sees what was considered.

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
| Fri ~14:00 | Scheduled task prepares the week | Claude session on Simon's Mac, notification to Simon |
| Fri evening – Sun noon | Simon reviews, asks for changes, writes "approved" | Same session |
| Mon 07:30 | Newsletter | MailerLite, group "Weekly Brief" |
| Mon 07:30 | Blog post | tinyrobotcompany.io/blog (merged on approval, embargoed until Mon 07:30, see below) |
| Mon 12:30 | LinkedIn post 1 | Simon's profile, shared by the company page (Simon schedules) |
| Mon 18:30 | Video 1 + Instagram carousel | TikTok, Instagram Reels, and YouTube Shorts with its own title and description (Simon schedules) |
| Wed 12:30 | LinkedIn post 2 | Simon's profile, shared by the company page (Simon schedules) |
| Wed 18:30 | Video 2 | TikTok, Reels, Shorts (Simon schedules) |
| Fri 12:30 | LinkedIn post 3 | Simon's profile, shared by the company page (Simon schedules) |
| Sun 18:30 | Video 3 | TikTok, Reels, Shorts (Simon schedules) |

Issue numbers: #1 is Monday 7 December 2026; add one per week.

## Deliverables for each issue

### 1. Newsletter (MailerLite draft)
- The week's main topic first, then 2 to 3 shorter stories, plus the "Microsoft and Nvidia this week"
  section when there is something worth saying. For each story: a clear headline, **what happened**
  (2–3 sentences), **why it matters** (1–2 sentences), **what it means for your business** (1–2
  practical sentences).
- End with the week's call to action (see "Inform first, then one invitation") before the sources.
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
  RSS feed until then, even once merged. Its own page is live as soon as the merge has deployed (kept out
  of search engines until `publishAt`), so the newsletter link works whenever the email goes out.
- Branch `weekly-brief/<N>`, run `npm test`, open a PR. Because of the embargo the PR can be merged as soon
  as Simon approves; the Monday-morning rebuild of the site (07:32 Paris) is what adds it to the blog and
  the feed. GitHub can run that rebuild hours late, so never rely on it for a link in the newsletter.

### 3. Three Pico Pie videos (vertical, 35–45 s each)
- **Video 1 (Monday):** the week's biggest story, explained.
- **Video 2 (Wednesday):** "What this means for your business": one practical angle for SME leaders.
- **Video 3 (Sunday):** the light one: a robotics story, a myth-buster or a "did you know", still tied
  to that week's topic. In a "From the bench" week, one of the three videos presents the product instead
  (header "FROM THE BENCH"); there is no fourth video.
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

### 5. LinkedIn posts (three per week)
LinkedIn is the business window: these posts are what makes a business owner think "this person knows
what they're talking about". They must be worth reading, not a summary of the news.
- **Voice:** Simon's, in the first person, as he'd say it to a client over coffee. Confident, plain,
  with an opinion. Written so it works from his personal profile (preferred) and the company page.
- **The first line is everything:** it must stand alone before LinkedIn's "…see more" (under about 150
  characters) and make people want the rest: a surprising fact, a tension, or a sharp opinion. Never start
  with "This week…", a company name or a date.
- **Shape:** one idea per post. Short paragraphs of one or two sentences, with white space. A concrete
  example or picture ("the founder's login", "a shared mailbox") rather than abstract wording. Say what you
  think and why. 120 to 250 words.
- **End:** a real question people can answer from their own experience (it drives comments), then the
  week's call to action or the link. Put the blog link in the post's first comment rather than the post
  itself, and say so in the review message.
- **No emojis, no hashtag walls** (at most three relevant hashtags), no hype words ("game-changer",
  "revolutionary"), no invented anecdotes: only use Simon's own experience if it is in the repo, the blog or
  something he has said.
- **The three posts:** Monday, the topic and Simon's take; Wednesday, the deeper angle (a big-vendor move
  or research result, and what it really means); Friday, practical: how a company would start, a "from the
  bench" example or a checklist, ending with the call to action.
- Put the three posts in their own section **near the top** of the review message, each with its day and
  time and the text for its first comment.

### 5b. YouTube Shorts (for each of the three videos)
The same video files go to YouTube Shorts, but YouTube needs its own text, written for search:
- **Title** (under 70 characters): what the video answers, in words people search for, ending with
  `#Shorts`. E.g. "AI agents now get their own work email #Shorts".
- **Description** (3 to 6 lines): one sentence on what the video covers, the week's call to action with
  hello@tinyrobotcompany.io, the blog link with `www`, then "Sources:" with the full URLs.
- **Tags:** 5 to 8 search terms.
- Give these in the review message under each video, next to the TikTok caption, and add a row to the
  schedule for each upload.

### 6. "From the bench": our own products (pillar 5)
Our products (for now [Switchboard](https://github.com/tinyrobotcompany/Switchboard) and the
[plugins marketplace](https://github.com/tinyrobotcompany/plugins)) appear when they fit the week's topic
or when the week's topic is pillar 5. Read the repo by cloning it into the scratchpad (it is public).
- **Facts only from the product's own repository** (README, docs, release tags and notes), read fresh that
  week. No performance claims, no comparisons with competitors, no "best", and state the real status
  (e.g. "macOS only", "in acceptance testing"). Never promote something people can't install yet.
- **Newsletter:** one short paragraph after the news and before "One thing to try", headed
  "From the bench (this one's ours)", linking to the blog post.
- **Blog:** a standalone post per product (not inside the Weekly Brief post), in the voice of the existing
  build notes in `app/data/blog.ts`, tags including the product area, embargoed with the same `publishAt` as
  that week's Brief, in its own PR (branch `bench/<product>-<topic>`).
- **Video:** one of the week's three videos, header "FROM THE BENCH", same checks as the others, with the
  repo link as its source.
- **LinkedIn:** usually the Friday post.

## Review and approval

- Present everything in one message, easy to scan, in this order: what could not be checked (if
  anything), the trend sheet and the chosen topic, the three LinkedIn posts, the newsletter (link to the
  MailerLite draft and the full text), the blog PR link(s), the three videos (sent as files) with scripts,
  captions, hashtags and sources, the carousel (slides sent as files) with caption, hashtags and sources,
  and the posting schedule.
- **A blog post is always proposed.** Every week includes at least one blog post for review (the Brief's
  own post, plus any "From the bench" post), each in its own PR. End the review message with a clear
  question for each post: "Publish the blog post <title> on Monday 07:30? (yes/no)".
- Simon decides per post. A blog post is published **only when Simon says so** for that post (e.g.
  "approved, publish both blog posts" or "approved, no blog"). If his reply is just "approved" and doesn't
  mention the blog, schedule the newsletter as usual and ask once "Publish the blog post(s) too?" before
  merging anything. If a post is not published, remove every link to it from the newsletter and the
  LinkedIn posts before scheduling, and leave its PR open.
- Simon never presses send in MailerLite or merges a PR himself: his reply is enough.
- Simon replies with changes in the same session; revise and re-send only what changed.
- On **"approved"**, straight away and in the same reply:
  1. for each blog PR **Simon said to publish**, check its `publishAt` is that Monday 07:30 Paris and its CI is green, then **merge it** (the
     embargo keeps it off the blog list and the feed until then);
  2. wait for that merge's "Deploy site" run on `main` to succeed, then open **every link in the
     newsletter that points to tinyrobotcompany.io** and check each returns 200. Only then schedule the
     MailerLite campaign for Monday 07:30 Europe/Paris. **Never schedule a newsletter with a link that
     does not open:** if one fails, stop and tell Simon (Issue #2 went out with a 404 because the post
     only appeared at the Monday rebuild, which GitHub never ran on time);
  3. use `send_later` for Monday at 07:50 Europe/Paris to come back and **check only**: the campaign
     shows as sent, the post is on https://www.tinyrobotcompany.io/blog/ and every newsletter link still
     returns 200. Tell Simon at once if any of it failed; starting "Deploy site" by hand needs his OK.
  Confirm all of this to Simon. Social posts are scheduled by Simon in each platform.
- Why merge on approval: the merge must happen while Simon is in the session. An unattended reminder
  firing on Monday morning is not allowed to merge a PR by itself (this blocked Issue #1's 07:25 merge).
- If approval comes after Monday 07:30, merging publishes the post within minutes, which is what we
  want by then.
- Without approval, nothing is published.

## Setup

```bash
bash tools/weekly-brief/setup.sh            # once per machine: Python packages + brand fonts
python3 tools/weekly-brief/render_video.py tools/weekly-brief/storyboards/example-3-ai-terms.json "$PWD/tools/weekly-brief/out/test.mp4"   # use an absolute output path
```

Fonts are fetched into `tools/weekly-brief/.fonts/` and videos go to `tools/weekly-brief/out/`; both are ignored by git. Keep all work inside the project folder. Pico Pie is drawn from
`public/brand/mascot.svg`, so a change to the mascot shows up in the videos too.
