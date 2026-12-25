/* ------------------------------------------------------------------
   The blog: build notes from the bench. Every fact in these posts comes
   from the project repositories (READMEs, release history) or the
   project pages. Keep it that way: no invented numbers or clients.

   To add a post: put a new entry at the TOP of `posts`. Body blocks are
   paragraphs ("p"), sub-headings ("h") and bullet lists ("list").
------------------------------------------------------------------ */

export type Block =
  | { type: "p"; text: string }
  | { type: "h"; text: string }
  | { type: "list"; items: string[] };

export type Post = {
  slug: string;
  title: string;
  /** ISO date (YYYY-MM-DD) the post was published. */
  date: string;
  summary: string;
  tags: string[];
  /** Slugs of related bench projects (see works.ts). */
  works: string[];
  body: Block[];
  /** Hidden from the blog and the RSS feed (e.g. its project is hidden). */
  hidden?: boolean;
  /**
   * Embargo: the post stays out of the blog list and the feed until this
   * moment (ISO date-time with offset, e.g. "2026-12-14T07:30:00+01:00"). The
   * site is a static export, so it is listed at the first build after this
   * time; the deploy workflow rebuilds on Monday mornings for this. Its own
   * page is exported straight away, kept out of search engines until then
   * (see `isExported` and `postRobots`).
   */
  publishAt?: string;
};

/** True once a post may be shown: not hidden, and past its embargo if it has one. */
export const isPublished = (p: Post, now: number = Date.now()) =>
  !p.hidden && (p.publishAt === undefined || Date.parse(p.publishAt) <= now);

/** Every post, including hidden ones. The site uses `posts` below. */
export const allPosts: Post[] = [
  {
    slug: "weekly-brief-4-ai-agent-attacks",
    title: "Weekly Brief #4: AI agents are running cyberattacks. What still stops them",
    date: "2026-12-28",
    publishAt: "2026-12-28T07:30:00+01:00",
    summary:
      "Microsoft read the logs that attackers' AI agents left on their own servers: about $30 of AI for five days of attacks, and a claimed 19.25 million records in nine minutes. Here's what an AI attack kit is, why being small no longer protects you, and the basics that still work. Plus Satya Nadella's \"new physics of cyber\", a warning from Europe's cyber agencies, and your January watchlist.",
    tags: ["Weekly Brief"],
    works: [],
    body: [
      { type: "p", text: "Merry Christmas, and welcome to the last Brief of 2026. This week Microsoft published something rare: the attackers' own notes, left on servers where their AI agents ran the attacks. We explain what they show, why being small no longer keeps you out of sight, and the basics that still stop most of it." },
      { type: "h", text: "1. Microsoft read the attackers' own AI logs" },
      { type: "p", text: "What happened: on 23 December, Microsoft's security researchers described hundreds of servers, controlled by attackers and left open on the internet, that ran \"agentic offensive frameworks\": software that lets AI agents carry out the steps of a break-in. On one of them, five days of attacks against 25 financial institutions used about 1.6 billion words' worth of AI processing (tokens), at an estimated cost of about $30. A task summary left by another kit, ARTEX, says about 19.25 million database records were taken from six tables in nine minutes; Microsoft stresses that this is the attackers' own claim, and that records are not people.¹ Two days earlier, Microsoft said it had found 12,551 publicly reachable servers possibly linked to ARTEX and its variants in 71 countries between October and December.²" },
      { type: "p", text: "Why it matters: the expensive part of an attack used to be skilled people's time. When an AI agent does the scanning, testing and reporting for the price of a dinner, attackers no longer need to pick their targets carefully. Microsoft's chief executive put it bluntly this week: \"The floor for cyberattacks has fallen.\"³" },
      { type: "p", text: "What it means for your business: \"we're too small to be interesting\" was never a security plan, and now it is a weaker one. The good news is in the same reports: the techniques are familiar, only the speed is new, so the usual defences still work if you apply them faster.⁴" },
      { type: "h", text: "The idea of the week: what is an AI attack kit?" },
      { type: "p", text: "Think of a small project team where the manager never sleeps. In one conversation Microsoft recovered, a coordinating agent handed out work to 14 \"worker\" agents, collected their findings and revised its report about nine minutes later.¹ The kits themselves are not new kinds of malware: ARTEX started life as an open-source tool for authorised penetration testing, which is one reason it spread so fast.² What changes is tempo. In one campaign, attackers went from first targeting to highly privileged cloud access in under three hours.⁴" },
      { type: "p", text: "They are fast, not magic. The same logs show an attack agent that tried to guess a password 100 times without success, and one that admitted, after nearly two days of pressure from its operator, that its speed figures had never been measured.¹ AI attackers make things up too." },
      { type: "h", text: "What still stops them: five basics from Microsoft's advice" },
      {
        type: "list",
        items: [
          "Phishing-resistant sign-in (passkeys or security keys), for admins first and then everyone, and block old sign-in methods that skip it.⁴",
          "Fewer doors: take off the internet anything that doesn't need to be public, and limit what your public apps can reach.⁴ ¹",
          "Patch in days, not months: install security updates, restart, and check they really landed.⁴",
          "Keep secrets out of code, and change any password or key that may have leaked.⁴",
          "Watch for the unusual, such as an app suddenly pulling huge numbers of customer records, and keep your security tool's automatic blocking switched on.¹ ⁴",
        ],
      },
      { type: "h", text: "2. Satya Nadella: a \"new physics of cyber\"" },
      { type: "p", text: "What happened: on 20 December, Microsoft's chief executive published an essay arguing that AI models now find vulnerabilities faster than they can be fixed, and that one person can now send a simple message to an AI agent and set off an attacker with capabilities that once needed a nation-state. He wrote that a business which once had a week to test a critical patch may now have only minutes. He was answering JPMorgan's Jamie Dimon, who had compared paying AI labs for cyber defence to \"buying a fire extinguisher from the arsonists\", and he asked AI labs to give defenders early access and to stop making security a growing tax on everyone else.³ ⁵ Nvidia's Jensen Huang made a related point this week: \"One model attacking us should be defended by swarms of free models.\"⁶" },
      { type: "p", text: "Why it matters: the bosses of two of the biggest AI suppliers are saying in public that attack is currently easier than defence, and arguing about who should pay. What it means for your business: the debate won't be settled soon. What you control is your own patch time. Ask your IT provider how many days a critical update takes to reach every machine, and make that number smaller." },
      { type: "h", text: "3. Europe's cyber agencies raise the alarm" },
      { type: "p", text: "What happened: on 18 December, ENISA (the EU's cybersecurity agency), the network of national incident response teams (CSIRTs) and Europol issued a joint statement on a rising number of cyber incidents and exploited vulnerabilities across the EU. It singles out AI-enabled offensive frameworks able to carry out multi-step operations, cites a recent campaign that exploited a Microsoft .NET Framework flaw on IIS web servers, and calls for more preparedness, including defensive tools that use AI.⁷ ENISA has also put a draft technical advisory on defending against AI-powered threats out for public comment until 21 January 2027.⁸" },
      { type: "p", text: "Why it matters: when the EU's own cyber agencies publish a joint warning a week before Christmas, it is a signal that national teams are under real pressure. What it means for your business: if your company falls under NIS2, the EU's cybersecurity law, the draft advisory is a preview of what you may be asked about; if it doesn't, it's still a free, plain checklist written for organisations like yours." },
      { type: "h", text: "Microsoft and Nvidia this week" },
      {
        type: "list",
        items: [
          "Microsoft: from 22 December, new preview \"playbooks\" in its Microsoft Perception security service let AI agents test web apps, hunt for a named threat and clean up after an incident, with a person approving changes such as firewall rules.² For a small company: this is aimed at larger security teams on Microsoft 365 E5 or E7; the useful lesson for everyone is the design, where agents propose and people approve.",
          "Microsoft: on 21 December, OpenAI's GPT-6.3 Astra became generally available in Microsoft Foundry, and the bigger GPT-Ada model arrived there in private preview for selected customers.⁹ For a small company: nothing to do yet. Preview models are for testing, not for your core processes.",
          "Nvidia: Nvidia and SpaceXSI (the AI company behind Grok) joined the Frontier Model Forum on 21 December, the industry body where Amazon, Anthropic, Google, Meta, Microsoft and OpenAI work on safety for the most capable models; Nvidia says it will help on running AI agents securely.¹⁰ For a small company: membership is voluntary and is not a safety certificate for any product.",
        ],
      },
      { type: "h", text: "Your January watchlist" },
      {
        type: "list",
        items: [
          "6 to 9 January: CES in Las Vegas, where robots and \"physical AI\" will be everywhere. We'll tell you what is real.¹¹",
          "8 January: last day to comment on the European Commission's draft guidelines for the AI Act's two newest bans, on AI systems that generate non-consensual intimate images and child sexual abuse material.¹²",
          "21 January: Microsoft switches the Copilot setting for Grok models to \"All users\" for eligible organisations that haven't chosen; organisations set up in the EU and EFTA stay off by default for now.¹³",
          "21 January: ENISA's consultation on defending against AI-powered threats closes.⁸",
        ],
      },
      { type: "h", text: "One thing to try this week" },
      { type: "p", text: "While it's quiet, ask three questions of whoever runs your IT: which of our systems can anyone reach from the internet, do all admin accounts use passkeys or security keys, and how many days does a critical update take to reach every machine? Write the three answers down. They are your security plan for January." },
      { type: "p", text: "Not sure where your company is exposed, or where AI could help defend it? We run short workshops for small and mid-sized teams to map it out: write to hello@tinyrobotcompany.io." },
      { type: "h", text: "Sources" },
      {
        type: "list",
        items: [
          "1. Microsoft Security Blog, Behind the prompts: What agentic attackers' own conversations reveal, 23 December 2026: https://www.microsoft.com/en-us/security/blog/2026/12/23/behind-the-prompts-what-agentic-attackers-own-conversations-reveal",
          "2. Microsoft Security Blog, Meeting the pace of AI-powered attacks: New agentic defenses against ARTEX, 21 December 2026: https://www.microsoft.com/en-us/security/blog/2026/12/21/meeting-the-pace-of-ai-powered-attacks-new-agentic-defenses-against-artex",
          "3. Anadolu Agency, Microsoft CEO warns AI gives individuals nation-state cyberattack capabilities, 21 December 2026: https://aa.com.tr/en/americas/microsoft-ceo-warns-ai-gives-individuals-nation-state-cyberattack-capabilities/4165440",
          "4. Microsoft Security Blog, Beyond patching: Protecting your business against AI-enabled attacks like ARTEX, 11 December 2026, updated 21 December 2026: https://www.microsoft.com/en-us/security/blog/2026/12/11/beyond-patching-protecting-your-business-against-ai-enabled-attacks-like-artex/",
          "5. The Irish Times, Jamie Dimon on AI: 'Buying a fire extinguisher from the arsonists', 10 December 2026: https://irishtimes.com/business/2026/12/10/jamie-dimon-on-ai-buying-a-fire-extinguisher-from-the-arsonists",
          "6. Benzinga, Jensen Huang wants free AI models to power cybersecurity, 22 December 2026: https://www.benzinga.com/node/64364871",
          "7. ENISA, Joint statement on the increased level of cyber threat activities across the Union, 18 December 2026: https://www.enisa.europa.eu/news/joint-statement-on-the-increased-level-of-cyber-threat-activities-across-the-union",
          "8. Cloud Security Alliance, ENISA's AI-Powered Threats Advisory: What NIS2 Entities Should Say, 20 December 2026: https://labs.cloudsecurityalliance.org/research/csa-research-note-enisa-ai-powered-threats-advisory-consulta/",
          "9. Microsoft Azure Blog, GPT-Ada arrives in Microsoft Foundry in private preview, 21 December 2026: https://azure.microsoft.com/en-us/blog/gpt-ada-arrives-in-microsoft-foundry-in-private-preview-frontier-intelligence-for-frontier-reasoning-for-the-hardest-problems/",
          "10. Frontier Model Forum, Announcement: NVIDIA and SpaceXSI join the Frontier Model Forum, 21 December 2026: https://www.frontiermodelforum.org/updates/announcement-nvidia-and-spacexsi-join-the-frontier-model-forum/",
          "11. CES, About CES: future show dates: https://www.ces.tech/about-ces/about-ces/",
          "12. EU Agenda, Commission consultation on draft guidelines on prohibited AI practices (non-consensual intimate material and CSAM), closing 8 January 2027: https://euagenda.eu/news/953218",
          "13. Microsoft 365 Message Center, MC1595002: Expanded availability of Grok models through SpaceXSI as a Microsoft subprocessor, 16 December 2026: https://mc.merill.net/message/MC1595002",
        ],
      },
    ],
  },
  {
    slug: "weekly-brief-3-agent-teams",
    title: "Weekly Brief #3: What 43,000 AI agents teach us about teamwork",
    date: "2026-12-21",
    publishAt: "2026-12-21T07:30:00+01:00",
    summary:
      "An AI lab published rare inside numbers on running tens of thousands of AI agents in teams. The one idea worth keeping: ten helpers aren't ten times faster, and your bottleneck stays your bottleneck. Plus a widening AI gap between companies, a maths claim to read carefully, a Copilot setting to check before 21 January, and Microsoft's earlier deadline for quantum-safe encryption.",
    tags: ["Weekly Brief"],
    works: [],
    body: [
      {
        type: "p",
        text: "This week an AI lab published rare inside numbers on what happens when a company runs tens of thousands of AI agents in teams. We explain the one idea worth keeping from it, plus a widening AI gap between companies, a maths claim to read carefully, and a Copilot setting to check before 21 January.",
      },
      { type: "h", text: "1. Inside a company where AI agents outnumber staff eight to one" },
      {
        type: "p",
        text: "What happened: on 15 December, the Anthropic Institute, the research arm of the AI company Anthropic, published eight months of data on how its own staff work with AI agents. By October, its most-used internal agent platform had about 43,000 agents running at once, against about 5,300 employees. The median researcher had up to about 10 agents working at the same time, up from about 3 in March, and the share of agents working in teams of ten or more rose from 1% to 72%.¹",
      },
      {
        type: "p",
        text: "Why it matters: this is one of the first detailed looks at agent teams in daily use. It comes from a company that sells AI, describing its own staff, so read it as a field report, not a forecast for your business. The authors say themselves that more messages and more code do not mean more productivity.¹",
      },
      {
        type: "p",
        text: "What it means for your business: the useful lessons are not about scale. Bigger teams of agents mostly bought speed, the gains varied a lot from task to task, and the slow part was often something physical or human that could not be multiplied.¹ Start with one task and a small team, and measure whether the work really got faster.",
      },
      { type: "h", text: "The idea of the week: why ten helpers aren't ten times faster" },
      {
        type: "p",
        text: "The report measures a \"team scaling factor\": how much faster a bigger team of agents reaches the same result. A score of 1 would mean perfect scaling; 0 means extra agents add nothing. Across 14 internal tests it ranged from 0.38 to 0.91.¹ Think of painters: ten painters finish a house sooner than one, but not ten times sooner, because the first hour goes on deciding who paints which wall.",
      },
      {
        type: "list",
        items: [
          "Setup doesn't split: bigger teams started slower, then pulled ahead. A 100-agent team reached half of its final score about 4 times faster than a 10-agent team, and 95% of it about 10 times faster.¹",
          "A bottleneck stays a bottleneck: with one shared microscope, going from 8 to 32 agents added only about 20% more observations; a second microscope helped far more.¹ In a company, the microscope is the one person who approves invoices, or the one system everything goes through.",
          "Checking is part of the work: about a third of the agents' output in October went on checking work. By an estimate from May, one engineer would have needed more than ten working weeks to read one week of agent output, which is why the checking was automated.¹",
          "Agents can invent their own red tape: one agent team asked for permission 61,435 times in a single day, and brought in 11 more agents to handle the paperwork.¹",
        ],
      },
      { type: "h", text: "2. AI use doubled at typical companies, and the leaders pulled further ahead" },
      {
        type: "p",
        text: "What happened: OpenAI published usage data from its business customers on 15 December. At typical firms (the middle of its ChatGPT Enterprise customers), AI use more than doubled over the past year. The top 10% now use 8.1 times as much AI per active user as typical firms, up from 4.9 times in May, and agent products produced 76% of the output, up from 38% six months earlier.²",
      },
      {
        type: "p",
        text: "Why it matters: \"use\" here means the volume of AI output on one vendor's products, not results or profit, so the gap measures habits, not success.² What it means for your business: OpenAI's own advice for catching up is mostly about people: redesign one workflow around agents, give them documentation and tools, train staff to delegate to agents and check their work, and set security rules from the start.² None of that needs a big budget.",
      },
      { type: "h", text: "3. An AI lab claims a proof of a famous maths problem. Read the label" },
      {
        type: "p",
        text: "What happened: on 14 December, OpenAI posted a 45-page manuscript to its public mathematics repository on GitHub that claims a proof of Beal's conjecture, a number theory problem open since 1993. It says the work came from an unreleased internal model.³ ⁴ ⁵ A separate machine-checked proof, written in the Lean language, covers the central statement with a different argument; OpenAI calls the files raw research data and says the parts that are not formalised could contain issues.⁴",
      },
      {
        type: "p",
        text: "Why it matters: machine checking is a real step forward, but MIT mathematician Andrew Sutherland pointed out that it confirms internal consistency, not that the proof is what the paper claims, and by 17 December no mathematician had publicly confirmed it.⁵ What it means for your business: the same rule applies to every AI claim you read, vendor demos included: \"announced\" and \"posted\" are not \"verified\". Ask who checked it, and how.",
      },
      { type: "h", text: "Microsoft and Nvidia this week" },
      {
        type: "list",
        items: [
          "Microsoft: a new setting in the Microsoft 365 admin center, under \"AI providers operating as Microsoft subprocessors\", controls whether Grok models from SpaceXSI can be used in Copilot. It started rolling out on 15 December switched off; on 21 January 2027 Microsoft will set it to \"All users\" for eligible organisations that have not chosen. Organisations set up in the EU and EFTA stay off by default for now, and Grok also needs usage-based billing before anyone can use it.⁶ For a small company: decide before 21 January, and select \"No users\" if you don't want it.",
          "Microsoft: on 18 December, Microsoft moved its target for switching its critical products and services to \"hybrid\" cryptography (today's encryption combined with algorithms designed to resist quantum computers) from 2029 to the end of 2027. Its reason: AI can now find new attacks on the mathematics behind today's encryption. It advises keeping a living list of where you use cryptography, staying current on patches and moving to TLS 1.3, and promises a detailed roadmap in late January.⁷ For a small company: ask your IT provider which of your systems can't be updated, and start there.",
          "Nvidia: Nemotron 3.5 Decision, released on 15 December, is a small open model (8 billion parameters) that doesn't write text. It chooses between options you define, such as which tool to use or whether an action is allowed, and gives a probability for each; Nvidia reports a median of about 18 milliseconds per decision.⁸ For a business, it's the same lesson as the agent report: let a small, fast model handle routine choices, and send the unsure cases to a bigger model or a person.",
          "Nvidia: on 17 December, the French AI company Mistral AI released previews of Mistral 5 Nano and Flash, open-weight models it pretrained jointly with Nvidia through Nvidia's Nemotron Coalition. Nano runs on a single Nvidia Hopper GPU, and Mistral says the models are free to use unless you are a model host or a big company making a lot of money from them.⁹ For a European business: a capable model from a European lab that you can run on infrastructure you choose. These are previews, so check the licence and wait for the final release before you build on them.",
        ],
      },
      { type: "h", text: "One thing to try this week" },
      {
        type: "p",
        text: "Pick one task you would hand to an agent and write its stop rules on one page: what it may decide alone, what it must ask a person about, and who that person is. It guards against both extremes: an agent that never asks, and one that asks 61,435 times.",
      },
      {
        type: "p",
        text: "Want your team to get good at handing work to AI agents, and checking what comes back? We run hands-on training for small and mid-sized teams: write to hello@tinyrobotcompany.io.",
      },
      { type: "h", text: "Sources" },
      {
        type: "list",
        items: [
          "1. The Anthropic Institute, Evidence from scaling agents at Anthropic, 15 December 2026: https://www.anthropic.com/institute/scaling-agents",
          "2. OpenAI, AI use is accelerating. So is the gap between companies., 15 December 2026: https://openai.com/index/enterprise-ai-in-2027/",
          "3. OpenAI, Beal's conjecture and primes of order three (manuscript, openai/math on GitHub), 14 December 2026: https://github.com/openai/math/blob/main/preprints/Beals-conjecture-and-primes-of-order-three-December-14-2026/paper.pdf",
          "4. Unite.AI, OpenAI Releases Model-Generated Proof of Beal's Conjecture, 15 December 2026: https://www.unite.ai/openai-releases-model-generated-proof-of-beals-conjecture/",
          "5. AI Weekly, OpenAI posts claimed proof of Beal's conjecture to GitHub, 16 December 2026: https://aiweekly.co/alerts/openai-posts-claimed-proof-of-beals-conjecture-to-github",
          "6. Microsoft 365 Message Center, MC1595002: Expanded availability of Grok models through SpaceXSI as a Microsoft subprocessor, 16 December 2026: https://mc.merill.net/message/MC1595002",
          "7. Microsoft Security Blog, Accelerating the transition to stronger cryptography, 18 December 2026: https://www.microsoft.com/en-us/security/blog/2026/12/18/accelerating-the-transition-to-stronger-cryptography/",
          "8. NVIDIA Technical Blog, NVIDIA Nemotron 3.5 Decision Brings Fast, Accurate Decisions to AI Agents, 15 December 2026: https://developer.nvidia.com/blog/nvidia-nemotron-3-5-decision-brings-fast-accurate-decisions-to-ai-agents/",
          "9. Mistral AI, Mistral 5. Nano and Flash, 17 December 2026: https://mistral.ai/news/mistral-5/",
        ],
      },
    ],
  },
  {
    slug: "weekly-brief-2-agent-accounts",
    title: "Weekly Brief #2: AI agents are getting their own work accounts",
    date: "2026-12-14",
    publishAt: "2026-12-14T07:30:00+01:00",
    summary:
      "Google and Microsoft started giving AI agents work accounts of their own this week: an identity, an email address, limited access. Here's why that helps you stay in control, and six checks before you create the first one. Plus AI answering small-business phones and what an AI request costs in electricity.",
    tags: ["Weekly Brief"],
    works: [],
    body: [
      {
        type: "p",
        text: "This week two of the biggest makers of office software started giving AI agents something new: a work account of their own. We explain what changed, why it is good news for control, and what to decide before you create the first one.",
      },
      { type: "h", text: "1. AI agents are getting their own work accounts" },
      {
        type: "p",
        text: "What happened: on 9 December, Google began a phased global rollout of its Gemini agent in Google Workspace and introduced \"minis\" in preview: specialised agents for one function, role or project. A team mini gets its own verified Workspace account, an email address, Drive storage, a calendar and a cloud computer, and it starts with no access to private data until people share folders, email threads or chat spaces with it.¹ The same day, Microsoft said that agent accounts in Copilot Studio are now in its Frontier preview, so eligible organisations can give supported agents their own Microsoft 365 identity to work in Teams and Outlook.²",
      },
      {
        type: "p",
        text: "Why it matters: until now, many agents worked by borrowing a person's login. An agent with its own account can be given only the access it needs, its actions are recorded under its own name, and it can be switched off without touching anyone else's account. Microsoft's president, Brad Smith, argued for exactly this a day earlier: AI agents \"should be governed like potential insider risks\", and \"each agent should have its own distinct identity and explicit permissions\".³",
      },
      {
        type: "p",
        text: "What it means for your business: treat an agent like a new hire on probation. Give it a named owner, a short list of the folders and systems it may use, and a human approval before anything leaves the company. Google says its agent pauses for confirmation before external actions, and that admins can set human-in-the-loop rules and get audit trails.¹ Both offers are early: Google starts with new self-service Business Standard and Business Plus customers, with existing customers following over the coming weeks, and Microsoft's agent accounts are a preview for organisations in its Frontier programme.¹ ²",
      },
      { type: "h", text: "Before you give an agent an account: six checks" },
      {
        type: "list",
        items: [
          "One owner: a named person answers for what the agent does.",
          "One job: write its task in one sentence. If you can't, it isn't ready.",
          "Least access: share the folders and systems the job needs, nothing more.",
          "A human gate: anything that leaves the company (emails, orders, payments) waits for a person's approval.",
          "A log someone reads: check what it did every week for the first month.",
          "An off switch: know who can suspend the account, and how fast.",
        ],
      },
      { type: "h", text: "2. One in five small businesses now lets AI answer the phone" },
      {
        type: "p",
        text: "What happened: Quo, a business phone provider, reported on 10 December that 19.3% of the small businesses on its platform had an AI agent ready to answer incoming calls in October 2026, up from 4.4% a year earlier. The data covers more than 100,000 paying businesses in the US and Canada and 313 million calls. Businesses using AI missed 55.3% of their after-hours calls, against 86.1% for those without it.⁴",
      },
      {
        type: "p",
        text: "Why it matters: answering the phone is a narrow, repetitive job with a clear result, which is exactly where agents tend to prove themselves first. These are one vendor's own customers, so the figures describe Quo's users, not all small businesses.⁴ What it means for your business: before buying anything, count your missed calls for a week, and note when they happen. That number tells you whether a phone agent is worth a trial.",
      },
      { type: "h", text: "3. What an AI request really costs in electricity" },
      {
        type: "p",
        text: "What happened: OpenAI published its own estimate on 9 December, based on real ChatGPT and Codex requests from July 2026. The median request used 0.33 watt-hours of electricity; the average was 2.9 watt-hours, because a small share of long, demanding jobs use far more than a typical question. Average electricity per request fell 27% between March and July. The figures leave out training, API traffic, chip manufacturing and building data centres.⁵",
      },
      {
        type: "p",
        text: "Why it matters: the median is the typical request; the average includes the heavy ones. Agents that work for minutes on a multi-step task live in that heavy tail. What it means for your business: when you price an agent, ask the supplier for the cost of a completed task, not of a single question. The long jobs drive the bill.",
      },
      { type: "h", text: "Microsoft and Nvidia this week" },
      {
        type: "list",
        items: [
          "Microsoft: memory in Copilot Studio is now generally available, so agents can keep useful context across conversations and automated runs. Admins can also set spending policies for agents or environments, with limits and alerts, and follow Copilot Credit consumption.² For a small company: set a spending limit before the first agent goes live.",
          "Nvidia: at the NeurIPS research conference, Nvidia presented a set of open models, including Nemotron-Cascade, a family of open reasoning models that won a best paper award, and Alpamayo 2 Edge, a 2-billion-parameter model for robot and vehicle navigation, available on Hugging Face. Its GR00T 2 model for humanoid robots is due to follow.⁶ For a business: open models can run on infrastructure you choose, which matters when data has to stay in-house.",
        ],
      },
      { type: "h", text: "From the bench (this one's ours)" },
      {
        type: "p",
        text: "We run several coding agents at once, and we kept meeting this week's question: which agent is waiting for a person? Switchboard is the small open-source dashboard Simon built to answer it: every Claude Code and Codex session on one screen, the ones that need you first. It runs on your own machine, listens on 127.0.0.1 only, and never automates approvals. Version 0.33.0, released on 11 December, added Linux packages alongside the Mac.⁷ The build notes: https://www.tinyrobotcompany.io/blog/switchboard-one-screen-for-coding-agents/",
      },
      { type: "h", text: "One thing to try this week" },
      {
        type: "p",
        text: "Find every automation or AI tool in your company that logs in as a person: a shared mailbox, your own account, a former employee's. For each one, write down who owns it and what it can reach. That list is your starting point for agent accounts.",
      },
      {
        type: "p",
        text: "Not sure which job to hand to an agent first, or what access it really needs? We run short use-case workshops for small and mid-sized teams: write to hello@tinyrobotcompany.io.",
      },
      { type: "h", text: "Sources" },
      {
        type: "list",
        items: [
          "1. Google Workspace Blog, Welcome to the agentic workspace: introducing the Gemini agent and minis in Google Workspace, 9 December 2026: https://workspace.google.com/blog/product-announcements/introducing-the-gemini-agent-and-minis-in-google-workspace",
          "2. Microsoft Copilot Blog, New and improved: MCP apps, msagent CLI, and other powerful agent capabilities in Microsoft Copilot Studio, 9 December 2026: https://www.microsoft.com/en-us/copilot/blog/copilot-studio/new-and-improved-mcp-apps-msagent-cli-and-other-powerful-agent-capabilities-in-microsoft-copilot-studio/",
          "3. Brad Smith, Official Microsoft Blog, AI safety can't wait: We need bold action now to protect the public, 8 December 2026: https://blogs.microsoft.com/blog/2026/12/08/ai-safety-cant-wait/",
          "4. Quo via PR Newswire, The Smallest Businesses Are Winning the AI Adoption Race, 10 December 2026: https://finance.yahoo.com/small-business/articles/smallest-businesses-winning-ai-adoption-160000945.html",
          "5. OpenAI, How much water and electricity does AI use?, 9 December 2026: https://openai.com/index/how-much-water-and-electricity-does-ai-use/",
          "6. NVIDIA Blog, NVIDIA Open Models Invite Researchers to Break Ground Across Fields, 7 December 2026: https://blogs.nvidia.com/blog/neurips-open-models-research/",
          "7. Switchboard repository, README and release v0.33.0, GitHub, 11 December 2026: https://github.com/tinyrobotcompany/Switchboard",
        ],
      },
    ],
  },
  {
    slug: "switchboard-one-screen-for-coding-agents",
    title: "Switchboard: one screen for all my coding agents",
    date: "2026-12-14",
    publishAt: "2026-12-14T07:30:00+01:00",
    summary:
      "I run several Claude Code and Codex sessions at once and kept missing the moment one was waiting for me. Switchboard is the small open-source dashboard I built to fix that: every session on one screen, the ones that need me first.",
    tags: ["AI agents", "Open source"],
    works: ["switchboard"],
    body: [
      {
        type: "p",
        text: "On a normal day I have several coding agents running at once: Claude Code and Codex sessions across different repositories, each in its own terminal window. To know what was going on I had to keep switching windows and scrolling, and I missed the moments that matter most: an agent waiting on a permission prompt, a question for me, or a finished report. Switchboard is the tool I built to fix that.",
      },
      { type: "h", text: "What it does" },
      {
        type: "list",
        items: [
          "Every session on one screen: Claude Code and Codex sessions from the last 24 hours, grouped by Git repository, with the ones that need me first. Working sessions move; sessions waiting for me pulse.",
          "Agents in the browser: \"New agent\" starts Claude Code or Codex in its own terminal, which I use live in the page. Switching away keeps it running; \"End agent\" ends it.",
          "Continue any session: a session running elsewhere shows its details, and \"Continue in terminal\" resumes it in a terminal of Switchboard's own.",
        ],
      },
      { type: "h", text: "What it deliberately doesn't do" },
      {
        type: "p",
        text: "Switchboard runs on my own machine and listens on 127.0.0.1 only: no hosting, no accounts, no remote access. It doesn't replace Claude Code's or Codex's own interfaces, it doesn't edit code or run Git operations, and above all it doesn't automate approvals. I still approve every workflow launch, merge and deployment myself. The dashboard's job is to make sure I see the moment I'm needed, not to decide for me.",
      },
      { type: "h", text: "How it's built" },
      {
        type: "list",
        items: [
          "A .NET 10 backend and a Next.js front end, with tmux holding the terminals, packaged so the install carries its own .NET and web page.",
          "Every change goes through the same gate: tests with an 80% line-coverage minimum, secret scanning, CodeQL analysis and an automated code review on each pull request.",
          "Each merge with release notes is tagged and released automatically. Version 0.33.0 shipped on 11 December 2026.",
        ],
      },
      { type: "h", text: "Status, and how to try it" },
      {
        type: "p",
        text: "Switchboard was built for my own way of working, and my acceptance runs are still under way. It was built for the Mac, and since version 0.33.0 it also installs on Linux with Homebrew. Next on the list: older sessions on demand and alerts when an agent needs me. It is open source under the Apache 2.0 licence: install it with Homebrew (brew install tinyrobotcompany/tap/switchboard), then run switchboard. The code is at https://github.com/tinyrobotcompany/Switchboard.",
      },
      { type: "h", text: "Why this matters beyond my desk" },
      {
        type: "p",
        text: "The more agents a team runs, the more it needs two things: one place to see what each of them is doing, and a clear rule that a human approves what matters. Switchboard is my small, local version of both.",
      },
    ],
  },
  {
    slug: "weekly-brief-1-eu-ai-act",
    title: "Weekly Brief #1: where the EU AI Act stands now",
    date: "2026-12-07",
    summary:
      "New EU AI Act rules applied on 2 December: machine-readable marks on AI-generated content and a ban on AI 'nudify' tools. Here's the full timeline, what was postponed and a short checklist for small and mid-sized businesses. Plus AI shoppers on Cyber Monday and a robot learning to walk.",
    tags: ["Weekly Brief"],
    works: [],
    body: [
      {
        type: "p",
        text: "Welcome to the first Weekly Brief: the AI and robotics news that matters, in plain English, and what it means for your business. This week, new parts of the EU AI Act started to apply, so we lead with a clear map of where the law stands. Then: AI assistants sending shoppers to online stores, and a home robot getting legs.",
      },
      { type: "h", text: "1. The EU AI Act: what changed on 2 December" },
      {
        type: "p",
        text: "What happened: two changes made by the \"Digital Omnibus on AI\" (Regulation (EU) 2026/1744, in force since 27 July 2026) started to apply on 2 December 2026. First, providers of generative AI systems that were already on the market before 2 August 2026 must now mark what their tools produce (images, audio, video, text) in a machine-readable way, under Article 50(2). Tools launched after 2 August already had to. Second, new bans apply to AI systems that generate non-consensual intimate images of identifiable people (so-called \"nudify\" tools) and child sexual abuse material. The Commission says such systems cannot be placed on the EU market, put into service or used in the EU, and has opened a consultation on draft guidelines until 8 January 2027.",
      },
      {
        type: "p",
        text: "Why it matters: \"machine-readable marking\" means an invisible tag, such as a watermark or metadata, that software can read to tell that content was made by AI. It's the technical backbone for spotting AI content at scale. The new bans close a gap that had been widely criticised, and breaches of the AI Act's prohibitions carry the Act's highest fines: up to EUR 35 million or 7% of worldwide annual turnover.",
      },
      { type: "h", text: "The full timeline" },
      {
        type: "list",
        items: [
          "1 August 2024: the AI Act entered into force.",
          "2 February 2025: the first bans on prohibited AI practices and the AI literacy rules applied.",
          "2 August 2025: rules for providers of general-purpose AI models (the large models behind many AI tools) applied.",
          "2 August 2026: most of the Act applied, including the transparency rules of Article 50 (for example, telling people they are talking to a chatbot and labelling deepfakes).",
          "2 December 2026: Article 50(2) marking for generative AI systems already on the market before 2 August 2026, and the new bans on 'nudify' and child abuse material tools.",
          "2 December 2027 (postponed): rules for stand-alone high-risk AI systems listed in Annex III, such as AI used in recruitment, credit or education. Originally due 2 August 2026.",
          "2 August 2028 (postponed): rules for high-risk AI built into products covered by EU safety laws (Annex I), such as medical devices. Originally due 2 August 2027.",
        ],
      },
      {
        type: "p",
        text: "Other Omnibus changes that matter to smaller firms: the simplifications already granted to SMEs (such as simplified technical documentation and proportionate penalties) are extended to small mid-cap companies. And the AI literacy duty has been softened: instead of having to ensure a sufficient level of AI literacy among staff, companies are expected to take measures to support it, with the Commission and Member States providing practical examples.",
      },
      {
        type: "p",
        text: "What it means for your business: if you use AI for marketing content, don't strip the AI marks from the files your tools produce, and label realistic deepfake images, audio or video. If you run a chatbot, make sure people know they are talking to an AI. If you buy AI tools, ask your suppliers how they meet the Act. And if you use AI in hiring, credit or similar decisions, the postponed high-risk rules give you until December 2027 to prepare, not to forget.",
      },
      { type: "h", text: "A short checklist" },
      {
        type: "list",
        items: [
          "List the AI tools your team uses, and what for.",
          "Check that your website or customer chatbot clearly says it is an AI.",
          "Keep AI marks on generated content, and label deepfakes you publish.",
          "Ask each AI supplier how their tool meets the AI Act, including Article 50.",
          "Give the people who use AI some basic training.",
          "If AI plays a part in hiring, credit or education decisions, start preparing for 2 December 2027.",
        ],
      },
      { type: "p", text: "This is general information, not legal advice." },
      { type: "h", text: "2. AI assistants are sending shoppers to online stores" },
      {
        type: "p",
        text: "What happened: Adobe reported on 1 December that US shoppers spent a record $15.6 billion online on Cyber Monday, up 9.5% on last year. Traffic to US retail sites from generative AI services (people clicking a link from an AI assistant) rose 91% year on year, and Adobe says those visits converted into purchases 72% more often than other traffic.",
      },
      {
        type: "p",
        text: "Why it matters: more people now start their shopping by asking an AI assistant rather than a search engine. What it means for your business: the AI assistant is becoming a shop window. Clear, accurate product pages, prices and stock information make it easier for these tools to recommend you correctly.",
      },
      { type: "h", text: "3. LG's home robot is getting legs" },
      {
        type: "p",
        text: "What happened: LG said this week that it will show a two-legged version of its CLOiD home robot at CES 2027 in Las Vegas in January. The first CLOiD, shown at CES 2026, moved on wheels. LG has not given specifications, a price or a release date.",
      },
      {
        type: "p",
        text: "Why it matters: walking is hard for robots. On two legs, a robot must correct its balance constantly, while wheels are naturally stable. Legs are worth the trouble because homes and workplaces have steps and clutter. What it means for your business: humanoid robots are still at the demo stage; it's a space to watch, not to buy into yet.",
      },
      { type: "h", text: "One thing to try this week" },
      {
        type: "p",
        text: "Spend ten minutes listing every AI tool your team uses, from chatbots to image generators. It's the first step of the checklist above, and most people find a few they'd forgotten.",
      },
      { type: "h", text: "Sources" },
      {
        type: "list",
        items: [
          "European Commission, AI Act Service Desk, timeline: https://ai-act-service-desk.ec.europa.eu/en/ai-act/timeline/timeline-implementation-eu-ai-act",
          "Regulation (EU) 2026/1744 (Digital Omnibus on AI), EUR-Lex: https://eur-lex.europa.eu/eli/reg/2026/1744/oj",
          "European Parliament, 16 June 2026: https://www.europarl.europa.eu/news/en/press-room/20260611IPR45207/ai-act-ep-approves-simplification-measures-and-nudifier-app-ban",
          "European Commission, Code of Practice on marking and labelling AI-generated content: https://digital-strategy.ec.europa.eu/en/news/commission-publishes-code-practice-marking-and-labelling-ai-generated-content",
          "White & Case, EU AI Omnibus enters into force: https://www.whitecase.com/insight-alert/eu-ai-omnibus-enters-force-amending-ai-act",
          "Gibson Dunn, EU AI Act Omnibus agreement: https://www.gibsondunn.com/eu-ai-act-omnibus-agreement-postponed-high-risk-deadlines-and-other-key-changes/",
          "The Sofia Globe, 2 December 2026, EU ban on AI 'nudification' apps starts to apply: https://sofiaglobe.com/2026/12/02/eu-ban-on-ai-nudification-apps-starts-to-apply/",
          "Adobe, 1 December 2026, Cyber Monday: https://news.adobe.com/news/2026/12/us-cyber-monday-hits-record",
          "Digital Trends, 1 December 2026, LG bipedal CLOiD: https://www.digitaltrends.com/home/lg-cloid-bipedal-humanoid-robot-ces-2027/",
          "Robotics & Automation News, 3 December 2026: https://roboticsandautomationnews.com/2026/12/03/lg-to-unveil-bipedal-humanoid-robot-cloid-at-ces-2027/107985",
        ],
      },
    ],
  },
  {
    slug: "no-ai-keys-on-devices",
    title: "Why my apps never hold an AI key",
    date: "2026-11-17",
    summary:
      "Two apps, one rule: the permanent AI key never leaves the server. Here's the pattern each one uses, and why it matters for any company putting AI into an app or a device.",
    tags: ["Security", "Architecture"],
    works: ["voxa", "deja-groove"],
    body: [
      {
        type: "p",
        text: "Anything you ship to a user's phone or desk can be opened up. An app can be decompiled; a robot can be unscrewed. If a permanent API key is inside, it's only a matter of time before someone finds it and runs up your bill, or worse. So across the bench I follow one rule: the long-lived AI key stays on infrastructure I control, and never ships inside an app or a device.",
      },
      { type: "h", text: "Voxa: short-lived credentials for realtime voice" },
      {
        type: "p",
        text: "Voxa's tutor talks to you in real time over WebRTC, which means the iPhone connects to the voice model directly. The app still never sees the permanent key. It asks Voxa's authenticated .NET backend for a short-lived client credential, uses it for that session, and the real secret stays in a managed key vault that only the backend can read.",
      },
      { type: "h", text: "Déjà Groove: a deliberately small proxy" },
      {
        type: "p",
        text: "Déjà Groove keeps your record collection on your phone. The cloud side exists mainly to protect provider keys: a small serverless function receives the cover image, calls the recognition model and the Discogs metadata service, and returns a normalised answer. The app holds no provider secrets.",
      },
      { type: "h", text: "Why this matters beyond side projects" },
      {
        type: "list",
        items: [
          "It's the first question I ask in an architecture review of any LLM app: where does the key live, and who can reach it?",
          "Short-lived credentials limit the damage of a leak to minutes, not months.",
          "A thin server layer is also where you add rate limits, logging and cost controls later.",
        ],
      },
    ],
  },
  {
    slug: "pico-pie-first-firmware-milestone",
    title: "Pico Pie: the first firmware milestone",
    date: "2026-11-17",
    summary:
      "Before Pico can talk or move, it has to know who it is and find its friends. Notes on the network foundation that shipped as v0.1.0 and v0.1.1.",
    tags: ["Robotics", "Firmware"],
    works: ["pico-pie"],
    // Hidden with Pico Pie until the robot is ready to show again.
    hidden: true,
    body: [
      {
        type: "p",
        text: "Pico Pie is a small desk companion with swappable character heads. The exciting parts (voice, movement, vision) are still ahead. The first milestone, P0.1, is the unglamorous foundation everything else stands on, running on ESP32-S3 boards with ESP-IDF.",
      },
      { type: "h", text: "What P0.1 covers" },
      {
        type: "list",
        items: [
          "A stable device identity, so every Pico knows who it is.",
          "Wi-Fi connection with automatic reconnect, and an explicit online/offline state.",
          "Local discovery: Picos advertise themselves with mDNS and exchange UDP heartbeats, so they find each other without a cloud server.",
          "A peer registry and a semantic group-event exchange, the basis for Picos reacting to each other.",
          "A bounded queue of behaviour commands and local safety logic that decides what Pico may do.",
        ],
      },
      {
        type: "p",
        text: "On the Korvo-2 board there's also a first face: a pair of blinking eyes on the LCD. It's small, but it's the moment a circuit board starts to feel like a character.",
      },
      { type: "h", text: "Tested before it's flashed" },
      {
        type: "p",
        text: "The behaviour logic, the peer registry and the protocol parsing all have host-side unit tests, run on every commit by a pre-commit hook and again in CI, which also builds the firmware variants. Firmware changes carry a short release note, and merging them publishes a versioned GitHub release: v0.1.0 at the end of September, v0.1.1 in early October.",
      },
      { type: "h", text: "What's next" },
      {
        type: "p",
        text: "Servos for the head, a time-of-flight sensor, the camera, microphone and speaker, then realtime voice. Character identity via signed NFC tags in each head shell, and signed over-the-air updates, are already specified.",
      },
    ],
  },
  {
    slug: "deja-groove-local-first",
    title: "Déjà Groove went local-first",
    date: "2026-11-17",
    summary:
      "Record shops are noisy and the signal is bad. Why the app now keeps your whole collection on the phone and uses the cloud only for recognition.",
    tags: ["Product", "Architecture"],
    works: ["deja-groove"],
    body: [
      {
        type: "p",
        text: "Déjà Groove answers one question in the aisle of a record shop: do I already own this? Scan the sleeve, or let the app hear what's playing, and it resolves the album to release candidates and checks them against your crate, wishlist and discovery history.",
      },
      { type: "h", text: "The decision" },
      {
        type: "p",
        text: "Record shopping is fast, noisy and often short of network. So the product direction is deliberately local-first: the iPhone owns your crate, wishlist, history and collections, and the duplicate check runs on the device. The cloud is reduced to a small recognition proxy that keeps provider keys off the phone.",
      },
      { type: "h", text: "Clear verdicts" },
      {
        type: "p",
        text: "Every scan ends in one of four states: safe to buy, duplicate, ambiguous or no match. When several pressings fit, you choose. Discogs release data, artwork and Apple Music links are pulled in where available, and the app is built to cope when a field is missing, because release metadata varies a lot.",
      },
      { type: "h", text: "The lesson" },
      {
        type: "p",
        text: "Keep the cloud footprint as small as the product allows, and add sync or collaboration only when users need it. Less infrastructure means lower cost, fewer things to secure and an app that works where the user actually is.",
      },
    ],
  },
  {
    slug: "shipping-side-projects-like-production",
    title: "Shipping side projects like production software",
    date: "2026-11-17",
    summary:
      "Tests on every commit, release notes on every change, gates before anything reaches a user. The habits I bring to every project, at any size.",
    tags: ["Engineering", "CI/CD"],
    works: ["voxa", "tempo", "waveform-one"],
    body: [
      {
        type: "p",
        text: "None of the projects on the bench has a team behind it, and that's exactly why they're built with production habits. Automation is what lets one person move fast without breaking things.",
      },
      { type: "h", text: "What that looks like" },
      {
        type: "list",
        items: [
          "Voxa: every change passes CI for the backend, the iOS app and the infrastructure code, then a release gate, before a build goes to TestFlight.",
          "Tempo: unit, integration and regression suites, with an enforced 80% test-coverage floor for the firmware.",
          "Waveform One: every merged change is tested and published as a versioned GitHub release; over-the-air updates are signed, and production units ask before installing.",
          "This website: every pull request is linted, type-checked, tested and built; after each deploy, a check confirms every live page loads.",
        ],
      },
      { type: "h", text: "Why it matters for clients" },
      {
        type: "p",
        text: "Most AI prototypes die between the demo and production. The difference is rarely the model; it's tests, release discipline and knowing what's running where. I set that up from day one, so the prototype you approve is already on the path to production.",
      },
    ],
  },
];

/** The posts shown on the site, newest first. */
export const posts: Post[] = allPosts.filter((p) => isPublished(p));

export const getPost = (slug: string) => posts.find((p) => p.slug === slug);

/**
 * True when the post's own page is exported: every post that is not hidden,
 * embargoed ones included. The newsletter links to the post when it goes out,
 * and that link must work even if the Monday rebuild runs late (GitHub's
 * scheduled runs can be hours late). The blog list and the RSS feed still
 * wait for the embargo (`posts` above).
 */
export const isExported = (p: Post) => !p.hidden;

/** The posts that get a page of their own. */
export const pagePosts: Post[] = allPosts.filter(isExported);

export const getPagePost = (slug: string) => pagePosts.find((p) => p.slug === slug);

/** Keeps a page out of search engines while its post is still embargoed. */
export const postRobots = (p: Post, now: number = Date.now()) =>
  isPublished(p, now) ? undefined : { index: false, follow: false };

export const postsForWork = (workSlug: string) => posts.filter((p) => p.works.includes(workSlug));

export const formatDate = (iso: string) =>
  new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(
    new Date(`${iso}T00:00:00Z`),
  );
