# SHASE — Website copy (v2, English)

Text in [brackets] is still a placeholder.
"Label" = set that line to **Paragraph 3** in the text editor (the Custom CSS turns it into a small red mono label).
Name rule: **SHASE** everywhere; **shasedrmz** only in the slogan, the domain and the legal pages.

---

## Site-wide

- **Site title:** SHASE
- **Header nav:** Work · About · Contact
- **Header button:** Join the club → /contact
- **SEO site title:** SHASE — shase your dreams
- **SEO description (≤155 chars):** SHASE shapes the future through the collective mind and artificial intelligence. Tools, apps, browser games and software on the road to AGI.

### Footer
- Logo (eyes only)
- SHASE — shase your dreams.
- raul@shasedrmz.org · dennis@shasedrmz.org
- Social: X → https://x.com/necioplit (remove all other icons)
- Small print: © 2026 shasedrmz · Impressum · Privacy · Cookie settings

---

## Home

### 1 · Hero (full height, full grin logo on the right)
- Label: `// SHASEDRMZ — SHASE YOUR DREAMS`
- **H1:** Shase your dreams.
- Body: We're shaping the future through the collective mind and artificial intelligence, one build at a time, on the road to AGI. Everything we make lives here.
- Buttons: **See the work** → /work · **Get in touch** → /contact

### 2 · The Lab (Summary block → Work blog, latest 3, grid)
- Label: `// THE LAB`
- **H2:** Latest experiments
- Body: Everything we build ends up here. Click anything. Break it. Tell us.
- Button: **All projects** → /work

### 3 · What we make (4 columns)
- Label: `// WHAT WE MAKE`
- **H2:** Four kinds of trouble
- **Tools** — Small utilities that fix one annoying thing really well.
- **Apps** — Bigger builds for the web and your phone.
- **Games** — Browser games you can play in ten seconds and lose an hour to.
- **Software** — Experiments in AI, automation and everything in between.

### 4 · The Club (teaser + waitlist — Newsletter block)
- Label: `// SOMETHING IS COMING`
- **H2:** The club opens soon.
- Body: SHASE is becoming a members' club for people who build the future: a small, invite-first circle of builders, artists and tinkerers working on AI and tech together. Membership opens later. The waitlist is open now.
- Newsletter block: placeholder "your@email.com", button **Join the waitlist**
- Small text: No spam. One email when the doors open.

### 5 · Talk to us (CTA band)
- **H2:** Got an idea? A bug? A reason we should meet?
- Body: We read everything. Collaborations, feedback, wild ideas — send it over.
- Button: **Contact us** → /contact

---

## Work (Blog page named "Work", URL /work)

Why a blog page: categories (filter by Tools / Apps / Games / Software), automatic
pagination, newest first, and the Home "Lab" section updates itself.

### Page intro (section above the blog, if your layout allows; otherwise use the page description)
- Label: `// THE ARCHIVE`
- **H1:** Everything we've shipped.
- Body: Tools, apps, games and experiments. Some useful, some ridiculous, all real. Filter by type, try anything, tell us what you think.

### Blog settings
- Layout: Basic Grid, 3 columns, 12 posts per page
- Show: thumbnail, title, excerpt, category. Hide: author, date (optional), comments
- Categories: Tools · Apps · Games · Software
- Tags (optional): tech used, e.g. AI, TypeScript, Python

### Template for each project (one blog post per project)
- **Title:** [Project name]
- **Category:** [Tools / Apps / Games / Software]
- **Featured image (thumbnail):** screenshot, 1600×1000 (16:10), JPG, under 300 KB
- **Excerpt (shows on the grid):** [What it does in one sentence.]
- **Post body:**
  - Label: `[TOOL / APP / GAME / SOFTWARE] — [2026]`
  - Button: **Launch** / **Play** / **Download** → [project URL, opens in new tab]
  - **What it is:** [2–3 sentences. What problem, who it's for.]
  - **Why we built it:** [1–2 sentences. The story.]
  - **Built with:** [e.g. TypeScript, Python, Claude API]
  - One screenshot, or a short **video block** instead of a GIF (much lighter)
  - Optional: playable embed (see `project-embed.html`), only on this page, never on the grid
  - Button: **Tell us what you think** → /contact

---

## About (URL /about)

### Intro
- Label: `// WHO'S BEHIND THE GRIN`
- **H1:** Two founders. One grin.
- Body: shasedrmz — shase your dreams. SHASE exists to shape the future through the collective mind and the use of artificial intelligence, on the road to AGI. Right now that means building in public: every tool, app, game and experiment goes up here. Next, it becomes a club.

### Manifesto (big text, one line per paragraph)
- We build first and explain later.
- We ship things people can actually click.
- We'd rather be strange than boring.
- The collective mind beats the lone genius.
- The future is a club. You're early.

### Founders (two columns)

**Raul**
Label: `// CO-FOUNDER`
TradFi neobroker builder // trader // coder of the vibes // we fuck around and find out
raul@shasedrmz.org

**Dennis**
Label: `// CO-FOUNDER`
Physical / digital builder // designer // vibe whisperer // endurance above all
dennis@shasedrmz.org

### CTA
- **H2:** Want in?
- Button: **Join the waitlist** → /contact

---

## Contact (URL /contact)

### Intro
- Label: `// OPEN CHANNEL`
- **H1:** Say something.
- Body: Want to collaborate, give feedback on something we built, or get on the list for the club? This goes straight to the founders. We usually answer within a few days.

### Form block (send submissions to raul@shasedrmz.org and dennis@shasedrmz.org)
- Name (required)
- Email (required)
- What's this about? (dropdown, required): Collaboration · Feedback on our work · Join the club · Press · Something else
- Message (required)
- Checkbox: Keep me posted about new projects and the club
- Submit button: **Send transmission**
- After-submit message: Got it. A human will get back to you soon.

### Side column
- Label: `// DIRECT LINE`
- Raul — raul@shasedrmz.org
- Dennis — dennis@shasedrmz.org
- X — @necioplit
- Newsletter block: **Join the waitlist** (same as Home)
