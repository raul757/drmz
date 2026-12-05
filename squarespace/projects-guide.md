# How SHASE projects live on the site

## The setup
1. **Each project is hosted on its own:** its own subdomain, e.g. `game.shasedrmz.org` or
   `tool.shasedrmz.org`, on Vercel, Netlify, Cloudflare Pages or GitHub Pages (all have free tiers).
   Add a CNAME record for the subdomain in Squarespace → Domains → shasedrmz.org → DNS.
2. **Squarespace is the showroom:** the **Work** page is a Squarespace blog. One post per project:
   screenshot, one-liner, category, a big **Launch / Play** button that links out.
3. **Home shows the latest 3** automatically (Summary block), so you never edit Home to add a project.

## Why it stays fast with 100+ projects
- The grid shows 12 projects per page (pagination) and Squarespace lazy-loads the images.
- Nothing heavy runs on Squarespace. Apps and games run on their own hosting.
- Playable embeds (`project-embed.html`) only go on a project's own page, and load only on click.

## Adding a project (about 5 minutes)
1. Work → **+** new post → title = project name.
2. Category: Tools / Apps / Games / Software.
3. Featured image: screenshot, 1600×1000, JPG, under 300 KB (squoosh.app to compress).
4. Excerpt: one sentence.
5. Body: label, Launch button, what it is, why we built it, built with (template in `copy.md`).
6. Optional: Code block with `project-embed.html` for click-to-play.
7. Publish. It shows up on Work and on Home.

## Rules for screenshots and media
- 16:10, same size for every project, so the grid lines up.
- Use a Video block (MP4) instead of GIFs. A 5 MB GIF is about a 300 KB MP4.
- One hero image per project. Extra images go in a gallery on the project page only.

## Later: when to change this
If posting gets tedious (lots of projects, auto-updating from GitHub), the Work section can move
to `work.shasedrmz.org`, built from this repo: adding a project = adding one small file, and the
site rebuilds itself. Squarespace has no API for creating blog posts, so automation means moving
that part off Squarespace. Not needed for launch.
