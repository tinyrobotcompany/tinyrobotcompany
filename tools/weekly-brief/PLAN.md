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
| 4 | 28 Dec 2026 | AI agents are running cyberattacks, and what still stops them (Microsoft's ARTEX/CyberStrikeAI research) | 2 Control and trust |

Rotation rule: don't use the same pillar three weeks running, and touch every pillar at least once in any
five weeks.
Issue #5 (4 Jan 2027) must be pillar 3 (Physical AI): pillar 3 has not been used in Issues #1 to #4 (pillar 5 was touched in
Issue #2's "From the bench"). A CES preview fits.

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
  Issue #4's week (checked 25 Dec): AI-run attacks dominated. Microsoft Security published its attackers'-own-logs research
  (23 Dec: about $30 of AI for five days against 25 banks; a claimed 19.25M records in nine minutes) and new Perception
  preview playbooks (22 Dec; E5/E7 trial until 31 Jan 2027). On LinkedIn, Nadella's "new physics of cyber" essay had about
  12K reactions and 1,265 comments; Microsoft's French page ran a Security Advent calendar and an ARTEX checklist; Azure
  and Developer pushed GPT-Ada (private preview) and Claude Opus/Sonnet 5.6 in Foundry. Watch Microsoft's late-January
  post-quantum roadmap.
- **Nvidia, physical AI:** the factory comeback "pairs humans with machines", open robot models (GR00T 2
  early access "coming soon", Alpamayo 2 Edge), safety-certified robot compute, agent safety (Model Risk
  Bench, agent safety panel), the Agile ONE SN humanoid due early 2027. Issue #4's week: Nvidia and SpaceXSI joined the Frontier Model Forum (21 Dec);
  Jensen Huang: "swarms of free models" for cyber defence (No Priors, 22 Dec); Isaac Lab 3.1 and Newton 1.9 released;
  the IGX Thor IEC 61508 certification (announced 8 Dec at GTC DC) was promoted again on LinkedIn.
- **EU cyber:** ENISA, the CSIRTs Network and Europol issued a joint statement on AI-enabled attack frameworks (18 Dec);
  ENISA's draft technical advisory on defending against AI-powered threats is open for comment until 21 Jan 2027.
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
- 21 Jan 2027: ENISA consultation on defending against AI-powered threats closes.
- 21 Jan 2027: Microsoft switches the Grok (SpaceXSI) subprocessor setting to "All users" outside the EU/EFTA.
- Year-end week (Mon 28 Dec): the "2026 in AI, in 10 dates" idea was set aside for the week's AI-attacks story; Issue #4
  kept a short January watchlist instead.

## Prepared in advance
- **Santa look: Issues #3 and #4 only.** Issue #3 (21 Dec) and, by Simon's decision of 25 Dec, Issue #4 (28 Dec) use
  `"outfit": "santa"` at the top of every storyboard and carousel spec (`render_video.py` and `render_carousel.py` swap
  the antenna for a Santa hat). From Issue #5 (4 Jan 2027) onwards, never use the Santa outfit: no `"outfit"` key.
- **Hooks (Simon's top priority from Issue #4):** write the hook first, with 5 options scored on glance, curiosity,
  relevance and truth; at most 8 words on 2 lines, speaking to "you"; scene 0 uses `"robot": "top"` with `"drop_in": true`,
  the hook as a `headline` at y=800 and an optional `sub` at y=1100, both `"in": 0`; check stills at 0, 0.5 and 1.5 s.
  The Instrument Serif headline font has no arrow glyph (→): write "to" instead.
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
TikTok, checked 25 Dec 2026: no Issue #3 video posted yet. Switchboard video (17 Dec, hook "3 AI agents at once. Which
one is waiting?" with the hook on screen at t = 0): 236 views, 1.56 s average watch, 0% watched to the end, 20% / 5% / 0%
still watching at 2 / 5 / 10 s: double the 2 s figure of the 9 and 12 Dec videos. Christmas video (25 Dec): 1 view, data
still processing. YouTube Studio was signed out in the built-in browser, so "Viewed vs. swiped away" was not checked.
TikTok, checked 18 Dec 2026: only two Pico Pie videos posted in the last 14 days (9 Dec: 343 views, 1.8 s average watch,
0.3% watched to the end, 10% / 3% / 2% still watching at 2 / 5 / 10 s; 12 Dec: 98 views, 1.59 s, 0%, 7% / 4% / 3%).
No Issue #2 video on TikTok yet. Retention at 2 s fell, not rose.
TikTok, checked 11 Dec 2026: four Pico Pie videos had 212 to 658 views each, an average watch time of 1.8 to 2.9 s,
and only 12 to 21% of viewers still watching at 2 s. From Issue #2 the hook text is on screen from the first frame
(t = 0); keep checking the 2 s figure each week.
At Issue #1 the newsletter had 1 subscriber. Every video and carousel ends on "link in bio" (the signup
page); LinkedIn posts close with the week's call to action. Once a month, report subscribers, LinkedIn
engagement and, above all, people who got in touch.
