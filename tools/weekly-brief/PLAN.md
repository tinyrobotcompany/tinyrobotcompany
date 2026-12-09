# The Weekly Brief: running plan

Read with the playbook (`README.md`). The week's topic is chosen each Friday from the trend sheet and the
pillar rotation, so there is no fixed calendar. This file keeps what has to be remembered from week to
week. Update it in the same PR as each week's blog post: add the week to the log, and change the threads
and dates that moved.

## Log (topic and pillar per week)

| # | Monday | Main topic | Pillar |
|---|---|---|---|
| 1 | 7 Dec 2026 | Where the EU AI Act stands now | 2 Control and trust |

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
- **Nvidia, physical AI:** the factory comeback "pairs humans with machines", open robot models (GR00T 2
  early access "coming soon", Alpamayo 2 Edge), safety-certified robot compute, agent safety (Model Risk
  Bench, agent safety panel), the Agile ONE SN humanoid due early 2027.
- **EU rules:** AI Act (feedback on the draft guidelines for the new bans until 8 Jan 2027; national
  sandboxes by 2 Aug 2027; Annex III high-risk rules from 2 Dec 2027; Annex I from 2 Aug 2028) and GDPR.
- **Our products:** Switchboard (public, macOS, Homebrew; in Simon's acceptance runs) and the plugins
  marketplace (catalog empty until the "Security and Compliance" plugin is published: ethical-hacking,
  gdpr-compliance-review, eu-ai-act-compliance-review). Don't promote the plugins before they can be
  installed; once they can, they fit pillar 2 weeks.

## Known dates
- CES 2027, Las Vegas: 6–9 Jan (LG's two-legged CLOiD; Nvidia present). Good for a pillar 3 week.
- 8 Jan 2027: feedback on the EU draft guidelines for the new AI Act bans closes.
- Year-end week (Mon 28 Dec): suggested "2026 in AI, in 10 dates" with a 2027 watchlist, unless Simon
  says to skip it.

## Prepared in advance
- **Issue #2 (Mon 14 Dec 2026) must include Switchboard** in "From the bench", whatever the week's main
  topic, so Simon reviews it with that week's Brief:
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
At Issue #1 the newsletter had 1 subscriber. Every video and carousel ends on "link in bio" (the signup
page); LinkedIn posts close with the week's call to action. Once a month, report subscribers, LinkedIn
engagement and, above all, people who got in touch.
