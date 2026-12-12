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
   * Embargo: the post stays out of the site and the feed until this moment
   * (ISO date-time with offset, e.g. "2026-12-14T07:30:00+01:00"). The site is
   * a static export, so the post appears at the first build after this time;
   * the deploy workflow rebuilds on Monday mornings for this.
   */
  publishAt?: string;
};

/** True once a post may be shown: not hidden, and past its embargo if it has one. */
export const isPublished = (p: Post, now: number = Date.now()) =>
  !p.hidden && (p.publishAt === undefined || Date.parse(p.publishAt) <= now);

/** Every post, including hidden ones. The site uses `posts` below. */
export const allPosts: Post[] = [
  {
    slug: "switchboard-one-screen-for-coding-agents",
    title: "Switchboard: one screen for all my coding agents",
    date: "2026-12-14",
    publishAt: "2026-12-14T07:30:00+01:00",
    summary:
      "I run several Claude Code and Codex sessions at once and kept missing the moment one was waiting for me. Switchboard is the small open-source dashboard I built to fix that: every session on one screen, the ones that need me first.",
    tags: ["AI agents", "Open source"],
    works: [],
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

export const postsForWork = (workSlug: string) => posts.filter((p) => p.works.includes(workSlug));

export const formatDate = (iso: string) =>
  new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(
    new Date(`${iso}T00:00:00Z`),
  );
