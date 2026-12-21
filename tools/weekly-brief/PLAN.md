# The Weekly Brief: running plan

Read with the playbook (`README.md`). The week's topic is chosen each Friday from the trend sheet and the
pillar rotation, so there is no fixed calendar. This file keeps what has to be remembered from week to
week. Update it in the same PR as each week's blog post: add the week to the log, and change the threads
and dates that moved.

## Log (topic and pillar per week)

| # | Monday | Main topic | Pillar |
|---|---|---|---|
| 1 | 7 Dec 2026 | Where the EU AI Act stands now | 2 Control and trust |
| 2 | 14 Dec 2026 | AI agents get their own work accounts (Google minis, Microsoft agent accounts) | 1 Agents at work |
| 3 | 21 Dec 2026 | What 43,000 AI agents teach about teamwork (Anthropic Institute scaling report) | 4 AI research, explained |

Rotation rule: don't use the same pillar three weeks running, and touch every pillar at least once in any
five weeks.

## Running threads (check each Friday; cover only when there is something worth saying)
- **Microsoft, agents and control:** agents that act in company systems and talk to each other
  (Agent Framework, agent-to-agent connections, hosted agents with their own identity), agents in Teams, the
  "Frontier Firm" message (from pilots to results "without losing control"), guardrails and agent
  security ("Securing the agentic insider", Execution Containers, Agent 365), data sovereignty, and Brad
  Smith's 8 Dec 2026 call for AI safety guardrails and a US law in the first half of 2027.
  On LinkedIn (checked 9 Dec 2026), Microsoft's page was dominated by this AI safety push: Satya Nadella's
  repost of the five-point call to action (about 10.7K reactions, 760 comments), Brad Smith's post (about
  1.6K reactions) and Microsoft On the Issues' "AI Safety Can't Wait" white paper. Also present: the
  Microsoft Security Advent calendar and identity security posts (French regional versions).
  Issue #3's week: Grok models in Copilot through SpaceXSI as a subprocessor, admin setting rolling out since 15 Dec,
  switched to "All users" on 21 Jan 2027 for tenants that haven't chosen (EU/EFTA tenants stay off by default;
  MC1595002). Worth a reminder in Issue #6 (18 Jan). Post-quantum: Microsoft moved its hybrid-cryptography target for
  critical products from 2029 to end 2027 (18 Dec); roadmap due late Jan 2027. LinkedIn, checked 21 Dec: Nadella's
  repost of it had about 6.8K reactions; Microsoft Developer pushed TypeScript 7.1; Azure, Muse models in Foundry.
  Agent identity moved into products in Issue #2's week: Copilot Studio agent accounts in Frontier preview, memory GA and
  spending policies (9 Dec); Google's Gemini agent and team "minis" with their own Workspace accounts (9 Dec). Watch
  for general availability and pricing of both.
- **Nvidia, physical AI:** the factory comeback "pairs humans with machines", open robot models (GR00T 2
  early access "coming soon", Alpamayo 2 Edge), safety-certified robot compute, agent safety (Model Risk
  Bench, agent safety panel), the Agile ONE SN humanoid due early 2027.
- **EU rules:** AI Act (feedback on the draft guidelines for the new bans until 8 Jan 2027; national
  sandboxes by 2 Aug 2027; Annex III high-risk rules from 2 Dec 2027; Annex I from 2 Aug 2028) and GDPR.
- **Our products:** Switchboard (public, macOS and, since v0.33.0 on 11 Dec 2026, Linux through Homebrew; in Simon's
  acceptance runs; its README status line still says "macOS only for now") and the plugins
  marketplace (catalog empty until the "Security and Compliance" plugin is published: ethical-hacking,
  gdpr-compliance-review, eu-ai-act-compliance-review). Don't promote the plugins before they can be
  installed; once they can, they fit pillar 2 weeks.

## Known dates
- CES 2027, Las Vegas: 6–9 Jan (LG's two-legged CLOiD; Nvidia present). Good for a pillar 3 week.
- 8 Jan 2027: feedback on the EU draft guidelines for the new AI Act bans closes.
- 21 Jan 2027: Microsoft switches the Grok (SpaceXSI) subprocessor setting to "All users" outside the EU/EFTA.
- Year-end week (Mon 28 Dec): suggested "2026 in AI, in 10 dates" with a 2027 watchlist, unless Simon
  says to skip it.

## Prepared in advance
- **Issue #3 (Mon 21 Dec 2026): Pico Pie wears his Santa look** (Simon's request, 17 Dec). Add `"outfit": "santa"`
  at the top of every storyboard and carousel spec for that week (`render_video.py` and `render_carousel.py`
  swap the antenna for a Santa hat; the beacon pulses from the pompom). Ask Simon whether to keep it for the
  year-end issue (#4, Mon 28 Dec); drop it from Issue #5 (4 Jan 2027).
- **Done for Issue #2 (prepared 11 Dec):** Switchboard in "From the bench" (PR #26, video, newsletter paragraph,
  Friday LinkedIn post). Kept here until Simon decides on PR #26:
  - the blog post in PR #26 (branch `bench/switchboard-intro`, embargoed to Mon 14 Dec 07:30): re-read the
    Switchboard repo, update the version and status if they changed, push any fix to that same branch, and
    list PR #26 in the review message next to the Brief's own PR;
  - the animated Pico Pie video from `storyboards/bench-switchboard-intro.json`, as one of the week's three
    videos (re-render it if the text changes), with its script, caption, hashtags and source;
  - the "From the bench (this one's ours)" paragraph in the newsletter, linking to
    https://www.tinyrobotcompany.io/blog/switchboard-one-screen-for-coding-agents/;
  - one LinkedIn post (usually Friday's) about it.
  Ask Simon whether to publish it, as for every blog post; merge PR #26 only if he says yes.

## Growth and results
TikTok, checked 18 Dec 2026: only two Pico Pie videos posted in the last 14 days (9 Dec: 343 views, 1.8 s average watch,
0.3% watched to the end, 10% / 3% / 2% still watching at 2 / 5 / 10 s; 12 Dec: 98 views, 1.59 s, 0%, 7% / 4% / 3%).
No Issue #2 video on TikTok yet. Retention at 2 s fell, not rose.
TikTok, checked 11 Dec 2026: four Pico Pie videos had 212 to 658 views each, an average watch time of 1.8 to 2.9 s,
and only 12 to 21% of viewers still watching at 2 s. From Issue #2 the hook text is on screen from the first frame
(t = 0); keep checking the 2 s figure each week.
At Issue #1 the newsletter had 1 subscriber. Every video and carousel ends on "link in bio" (the signup
page); LinkedIn posts close with the week's call to action. Once a month, report subscribers, LinkedIn
engagement and, above all, people who got in touch.
