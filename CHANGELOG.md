# Changelog

What changed on [tinyrobotcompany.io](https://tinyrobotcompany.io), newest first.
Each version is also a [GitHub release](https://github.com/tinyrobotcompany/tinyrobotcompany/releases).

## v1.8.0 · 2026-12-15

The studio works from anywhere, the robot can be nudged, and Switchboard leads the bench.

- **Location:** the site now gives the studio's location as "Anywhere", with no mention of Paris. This covers the hero line, the status ticker, the rates panel, the bench's availability card, the About section and the footer. The legal notice keeps the registered head office address
- **Mascot:** touch the robot with the mouse (or a finger) and she gets a playful nudge away from it. A faster swipe gives a harder push. She tips over a little and winks, then eases back to her usual bounce within about a second. Without interaction nothing changes, and with reduced motion she stays still as before
- **R&D section:** Switchboard, the one tool that is out now, comes first as a full-width card marked "Out now". Below it come Voxa with the availability card, then Déjà Groove, Tempo and Waveform One. The intro paragraph now starts with Switchboard
- **About:** the statement now says ten years leading AI engineering, matching the track record

## v1.7.5 · 2026-12-14

The legal notice and privacy policy now carry the company's registered details.

- **Legal notice:** published by TINY ROBOT COMPANY (TRC), SAS, with its head office in Châtenay-Malabry, SIREN 133 433 292, SIRET 133 433 292 00017, registration in the RNE (INPI) on 4 December 2026, its activity (NAF/APE 62.02A), its share capital of €1,000 and its publication director, Dr Simon Holmes, Président. The VAT number is shown as pending until it is issued. The "being set up as a company" notice is gone
- **Privacy policy:** the data controller is now the company, at its head office address

## v1.7.4 · 2026-12-14

Newsletter links to the week's blog post always open.

- **Blog posts:** an embargoed post now has its own page as soon as it is merged, so the link in the newsletter works even when GitHub runs the Monday rebuild late. Until its publish time the post stays off the blog list and the RSS feed, and its page tells search engines not to index it. Weekly Brief #2 went out on 14 December with a link that returned 404 because the rebuild had not run
- **Weekly Brief playbook:** the newsletter is scheduled only after the post's merge has deployed and every site link in it opens; the Monday check now also opens the links

## v1.7.3 · 2026-12-12

Release notes for the merges that went out without one. Nothing changes on the site.

- **Changelog:** dated entries for v1.6.1 to v1.6.9 (30 November to 12 December) and v1.7.1 to v1.7.2 (12 December), each with its tag and GitHub release on its own merge commit
- **Changesets:** the two `.changeset` notes from the contact card and Wallet card are now in this changelog, so their files are removed

## v1.7.2 · 2026-12-12

Weekly Brief video renderer. Nothing changes on the site.

- **First frame:** text set to appear at the start is fully visible on frame 0, and Pico Pie is on screen from the first frame; the old fall-in is now opt-in (`"drop_in": true`). TikTok data showed about half of viewers leaving within the first second, while frame 0 was still black

## v1.7.1 · 2026-12-12

Weekly Brief playbook. Nothing changes on the site.

- **LinkedIn:** posts in Simon's own voice, a first line that stands alone before "…see more", one idea per post, a real question at the end and the blog link in the first comment
- **YouTube Shorts:** each video gets its own title, description with sources and call to action, and tags

## v1.7.0 · 2026-12-12

Switchboard joins the bench.

- **Switchboard:** a new work page at `/works/switchboard/` for the open-source dashboard that runs several AI coding agents at once: both install routes (Homebrew on macOS and Linux, the signed apt repository on Ubuntu 24.04+ and Debian 13+), an "Install it" button and screenshots of the real interface in browser frames (run against demo sessions)
- **Status ticker:** a new "Out now: Switchboard" item; the beta, released and on-the-bench lists now come from the works data, so they stay in step with the bench
- **Home page:** a full-width Switchboard card in the bench, with its overview screen; the bench introduction and the "Want one?" strip mention it
- **Released works:** a work that is already out gets a direct install link instead of a waitlist, and stays off the waitlist form
- **Blog:** the Switchboard post is linked from its work page once it is published

## v1.6.9 · 2026-12-12

- **Blog:** "Switchboard: one screen for all my coding agents", the first "From the bench" post, embargoed until Monday 14 December at 07:30 (Paris), plus the storyboard for its Pico Pie video

## v1.6.8 · 2026-12-12

- **Blog:** Weekly Brief #2, "AI agents get their own work accounts", embargoed until Monday 14 December at 07:30 (Paris)
- **Weekly Brief:** plan entry for Issue #2, and the storyboards and carousel spec for its videos

## v1.6.7 · 2026-12-09

Weekly Brief plan. Nothing changes on the site.

- **Blog posts:** every issue proposes a blog post, published only when Simon says yes; Issue #2 always includes the Switchboard post and its video

## v1.6.6 · 2026-12-09

- **Repository:** `.worktrees/` is ignored, so temporary git worktrees can live inside the project folder. Nothing changes on the site

## v1.6.5 · 2026-12-09

Weekly Brief playbook, reworked after Issue #1. Nothing changes on the site.

- **Strategy:** the goal (interest that turns into development, training and workshop contracts), five pillars (agents at work, control and trust, physical AI, AI research explained, and "from the bench") and one main topic a week across every channel
- **Weekly output:** newsletter, blog post, three LinkedIn posts, the Instagram carousel and three Pico Pie videos
- **Research and sources:** a trend sheet from the big vendors' own channels before the topic is chosen, and numbered superscript citations matching the sources list
- **Plan:** `PLAN.md` keeps running threads, known dates, a topic log and the pillar rotation, in place of the fixed 13-week calendar

## v1.6.4 · 2026-12-07

- **Embargoed blog posts:** a post can carry a `publishAt` time; the blog pages and the RSS feed leave it out until then, so its PR can merge as soon as it's approved
- **Monday rebuilds:** the site rebuilds on Monday at 07:32 Paris time (summer and winter), with a later safety-net run, so embargoed posts go live on time

## v1.6.3 · 2026-12-07

- **Blog:** Weekly Brief #1, "Where the EU AI Act stands now": the 2 December 2026 changes, the full timeline and a checklist for small companies, with Adobe's Cyber Monday AI-traffic data and LG's two-legged robot
- **Weekly Brief:** storyboards for the issue's Pico Pie videos and its carousel spec

## v1.6.2 · 2026-11-30

- **Apple Wallet card:** Simon's signed Wallet business card, with its source images and the signing and renewal steps. No private key or signing credentials are in the repository
- **Contact QR codes:** the website QR and the downloadable PNG and SVG show the red robot, and still carry the full contact details for offline scanning

## v1.6.1 · 2026-11-30

- **Contact card:** a new `/simon/` page with Simon's contact details, and a downloadable QR (PNG and SVG) that holds the full contact card, so a phone can save it without opening a web page
- **NFC:** `/simon/contact.vcf` serves the contact file directly, for an NFC sticker to open
- Simon's mobile number is published with his explicit approval

## v1.6.0 · 2026-11-27

Weekly Brief: Instagram carousels as finished images. Nothing changes on the site.

- **Carousel renderer:** `render_carousel.py` turns a short JSON file into 1080×1350 slides (cover, explanation slides, closing "follow / newsletter" slide) in the Pico Pie style, plus a contact sheet for checking
- **Playbook:** the weekly issue now delivers the carousel as ready-to-upload images with a caption, instead of text only; an example carousel is included

## v1.5.1 · 2026-11-27

- **Weekly Brief playbook:** the blog post is published on Monday at 07:25, just before the newsletter, instead of as soon as the issue is approved

## v1.5.0 · 2026-11-25

Weekly Brief production tools. Nothing changes on the site.

- **Playbook:** `tools/weekly-brief/README.md` sets the audience, the news / education / fun mix, accuracy rules, the weekly schedule, the deliverables and the approval step
- **Video renderer:** `render_video.py` turns a storyboard into a vertical Pico Pie video (1080×1920), drawn from the brand mascot
- **Setup:** `setup.sh` installs the Python packages and the brand fonts; an example storyboard is included

## v1.4.1 · 2026-11-25

- **Blog tests:** the check on old `/log/` redirects now covers only the 3 posts published before the rename, so adding a new post no longer fails the build

## v1.4.0 · 2026-11-25

The Weekly Brief newsletter.

- **Newsletter page:** `/newsletter/` with a sign-up form (first name optional, email, consent), sent to MailerLite with double opt-in
- **Blog:** a Weekly Brief sign-up box under the blog index and every post, and a "by email" link next to the RSS feed
- **Footer:** new "Newsletter" link
- **Privacy policy:** a new section on the newsletter and MailerLite; last updated 25 November 2026

## v1.3.0 · 2026-11-25

The Log is now the Blog.

- **Blog:** the build notes move from `/log/` to `/blog/`, and the menu, footer and project pages say "Blog"
- **RSS feed:** now at `/blog/feed.xml`
- **Redirects:** old `/log/` links and the old feed address redirect permanently (301) to their new addresses, so shared links and existing subscribers keep working

## v1.2.0 · 2026-11-24

AI adoption as a service.

- **AI adoption & training:** the training card becomes a full adoption offer: tool choice and rollout, an AI use policy (GDPR, EU AI Act), training for each team, champions and usage measured after 90 days
- **Adoption programme:** 6 days over 3 months for €9,000, next to the half-day workshop (€900) and full day (€1,500)
- **EU AI Act:** the card explains the AI-literacy duty in force since February 2025
- **Hero:** the intro now says "get their teams using it", and the chip reads "AI adoption"
- **Fractional head of AI:** now also leads AI adoption across the company

## v1.1.0 · 2026-11-23

Pricing by the work.

- **Build rates by complexity:** simple €600 / day, medium €800–900, complex AI €1,000–1,200; advice and training stay at €1,500 / day
- **How building is priced:** a new section defining each level with examples, the quoting rule, and how iOS and Android apps are priced
- **Rate card:** leads with "from €600 / day", the advice rate and fixed-price ways to start; links to the track record
- **Services:** 2-day diagnostic (€3,000), 2- and 4-week prototype sprints priced by complexity, training from €900 a half day, a 3-month minimum on the 4-day fractional tier

## v1.0.0 · 2026-11-18

The full launch: booking, sign-ups and the reworked offer.

- **Booking:** "Book a call" opens Cal.com, with the chosen service filled into the notes; email fallback when booking is off (#5, #8, #9)
- **Sign-ups:** waitlist and beta form for the apps and devices, sent through Web3Forms (#5, #8)
- **Services:** hero chips link straight to each service card (#9)
- **Headline:** "Small studio. Serious AI, built to work." with a new intro (#9)
- **Contact:** social icons in the contact panel (#9)
- **Projects:** status lines (works today, next, availability), "Where your data goes" notes for the apps, Pico Pie hidden for now (#8)
- **Images:** Tempo screens with personal details hidden; a Waveform One mock drawn from its CAD model and firmware (#9)
- **Log:** build notes from the projects (#7)
- **Sectors:** example use cases by sector; space for testimonials (#7)
- **Wording:** cloud-agnostic (AWS, Azure or Google Cloud), new projects from January 2027, one wording for languages (#8)
- **Mascot:** the labels around the logo animation are gone (#9)
- **Docs:** README rewritten as a project guide (#6)

## v0.2.0 · 2026-11-16

The offer and the real projects.

- **Services and prices:** a clear offer with day rates and fixed-price formats (#4)
- **Track record and legal:** track record section, legal notice and privacy policy (#4)
- **Tests:** content, data and link tests in CI, with a smoke test after each deploy (#4)
- **Projects:** placeholder projects replaced with the real ones (#3)

## v0.1.0 · 2026-09-08

The first site.

- **Hosting:** Azure Static Web Apps with CI/CD and brand assets
- **Mascot:** bounce, wobble, spin and expression cycling (#1)
- **Fixes:** text updates, contact email link and section formatting (#2)
