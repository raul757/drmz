# SHASE — context brief (handoff for new sessions)
*As of Dec 6, 2026. Repo: `raul757/drmz`, branch `claude/loving-gates-3dm3ki`.*

## What SHASE is
- **Name:** full name **shasedrmz** ("shase your dreams"). Write it **SHASE** everywhere, and use "shasedrmz" only in the slogan, the domain and legal text.
- **One-liner:** shasedrmz — shase your dreams. Designed to shape the future through the collective mind and the use of artificial intelligence, on the road to AGI.
- **What it is now:** a creative tech collective. Two founders build in public, and every tool, app, browser game and piece of software they make is shown on the site.
- **What it becomes:** an exclusive, invitation-only cyberpunk AI/tech **members' club**, built on exclusivity and working together. Membership (free or paid), courses and a subscription come later.
- **Founders:**
  - **Raul:** TradFi neobroker builder // trader // coder of the vibes // we fuck around and find out. raul@shasedrmz.org
  - **Dennis:** physical/digital builder // designer // vibe whisperer // endurance above all. dennis@shasedrmz.org
- **Audience:** English first, German later. Worldwide, with a focus on the US and Western Europe.
- **Social:** X **@necioplit**. That's the only channel so far.

## Brand
- **Logo:** a hand-drawn grinning cat (Cheshire-like) with red eyes, and "SHASE" written in its grin. The eyes alone are the icon and favicon. Files: `brand/`.
- **Concept:** the hand-drawn cat is the human side; everything else is clean and exact, like a machine. Human plus AI.
- **Look:** dark, calm, "weightless". Background `#0B0B0C`, text `#EDEBE7`, muted text `#8E8E95`, surfaces `#141416`. **Red `#E10620` only on the cat's eyes and the single "Join the club" button. Never red text.** Font: Inter. Pill buttons, rounded corners, lots of space.
- **Voice:** short and confident, a little mischievous ("Four kinds of trouble", "Lucky counts as a mistake"). Direct, never corporate, never hype words like "crush", "dominate" or "revolutionize".
- **Recurring motifs:** the grin, the eyes, nine lives, "the cat sleeps", redacted / declassified, "// LABELS" in small caps.

## Website: shasedrmz.org
- **Platform:** Squarespace 7.1. The site is **private** (unpublished), and the trial ends **Dec 19, 2026**, when a paid plan is needed. JavaScript and Code Injection need a plan above Basic.
- **Pages:**
  - **Home:** hero ("Shase your dreams."), Latest experiments (Work cards), The Club (waitlist + contact).
  - **Work:** project archive, being rebuilt as a Blog page with categories Tools / Apps / Games / Software; one post per project. Home pulls the latest 3 automatically.
  - **Vault:** the public face of the member fund.
  - **About:** founders and manifesto.
  - **Contact:** form, direct emails, X.
  - **/whitelist:** the fund's rules (not in the navigation).
- **How the site gets edited:** this cloud session writes briefs, CSS and copy, and pushes them to the repo. A **local** Claude Code session with Claude in Chrome ("Squarespace site audit") pulls them, works in the Squarespace editor, and pushes screenshots and a report back.
- **Status:** round 4 brief pending (`squarespace/browser-tasks-4.md`). Images still to upload: the Vault lives graphics and the locked teaser.
- **Projects:** each project is hosted on its own subdomain (Vercel / Cloudflare Pages), and the site links to it.

## The SHASE Vault (member fund) — draft, not yet live
- Members pay a **$200 entry fee** (it goes to the Treasury, never invested) plus **$50/week** each. Contributions buy **units** at that week's price, so newcomers don't share earlier gains. Max **21 members**, by invitation.
- **Three layers:**
  - **Whitelist:** rigid public rules (`fund/whitelist.md`).
  - **Catalogue:** the living playbook, members only.
  - **Proposals:** weekly votes.
- **Custody:** a Safe multisig on Base. In the founding phase (2–5 members) every member signs, so **the vote is the transaction**. From 6 members on: a ⅔ majority, plus "Ragequit" (anyone who voted no can leave at the pre-trade price).
- **Hard limits:** max 3× leverage, at least 20% in stablecoins, max 25% in any one asset. **Nine Lives:** losing decisions cost lives; at 0, everything goes to stablecoins and "the cat sleeps" for 30 days. Leaving is always allowed (3% fee in the first 6 months).
- **Rituals:** a rotating Devil's Advocate, a pre-mortem on every proposal, and verdicts (right / lucky / unlucky / wrong).
- **Infrastructure:** Discord is the clubhouse. A members-only **live wallet tracker** lives in `tracker/` (static app, Blockscout API, Cloudflare Pages + Access).
- **Day 1 setup not done yet:** agreement, hardware wallets, Safe, Discord, first contributions.

### Disclosure rules — IMPORTANT for any content tool
"Show the grin, hide the cat." **Public:** the Whitelist, seats (2/21), weeks, Nine Lives, number of decisions, verdicts, and a **redacted** decision log. An asset is revealed only **90 days** after the decision; sizes are never revealed.
**Never publish:** Vault value, returns or performance, positions, wallet addresses, the Catalogue, live votes, or member identities other than the founders.
**Never** "invest with us" or any solicitation. Legal reason: the Vault must not look like a public investment offer (BaFin / SEC).

## Content raw material (for automation)
- **Work:** every new project (name, type, one-liner, link, screenshot) → a launch post plus a Work blog post.
- **Build-in-public:** progress, failures, behind the scenes from both founders.
- **Declassified Vault decisions** (90 days or older): thesis, verdict, lesson. Asset only, never amounts.
- **Manifesto lines and club teasers** ("21 seats. By invitation.") drive the waitlist.
- **Calls to action:** the waitlist / "Join the club" (shasedrmz.org/contact), "See the work" (/work).

## Repo map
- `brand/`: logos, favicon, lives graphics
- `squarespace/`: custom.css, copy.md, browser task briefs 1–4, project-embed.html, projects-guide.md
- `fund/`: whitelist.md, catalogue.md, operations.md, website.md
- `tracker/`: live Vault history app
- `preview/`: mockups (home, vault, tracker)
- `screenshots/`: reports from the browser session

## Next project: content automation tool (multi-agent)
- **Build it in this repo** (`raul757/drmz`), in its own folder: **`content-engine/`**. Keep it apart from the website files.
- **Inputs it can read straight from the repo:**
  - this brief (brand, voice, disclosure rules)
  - `squarespace/copy.md` (approved copy and voice examples)
  - `fund/whitelist.md` (what may be said about the Vault)
  - `brand/` (images for posts)
- **Hard rule for every agent:** the disclosure rules above. Add a reviewer/compliance agent that blocks any post mentioning Vault money, returns, positions, addresses or solicitation.
- **First channel:** X @necioplit. The website's Work blog is fed manually (Squarespace has no API for creating posts).
