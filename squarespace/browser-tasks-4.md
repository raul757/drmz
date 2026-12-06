# Round 4 — fixes from the round-3 review (Chrome session brief)

First `git pull`. Same rules: don't publish, don't delete pages, no billing. Save after each step.

1. **Whitelist page: remove the outside link (urgent).** In rule 2.3, delete "See operations.md, Legal." completely, so the sentence ends "…its likely legal foundation.)" Also:
   - Delete the indented intro paragraph above Article 0 ("The Whitelist is the rigid layer…"). It repeats the page intro.
   - Meta line → `Version 0.1 · Draft, not yet in force · SHA-256 cb1a3dd3…827a9c`
2. **Custom CSS:** replace everything with the new `squarespace/custom.css`. It already uses `#page` instead of `#sections`, and Paragraph 3 is no longer uppercase.
   - Then retype every **label** in capitals, e.g. "// THE VAULT", "// HOW IT WORKS", "// CO-FOUNDER".
   - Fine print, footnotes, the © line and the meta line stay in normal case.
3. **Buttons everywhere:** resize every button block so it fits its text (about 3–4 grid columns wide). Left-align it under the text it belongs to. No button floats alone on the right side of a section. This includes Home "All projects", About "Join the waitlist" and the Vault buttons.
4. **Home:**
   - Hero: move the text so it starts at the left margin, aligned with "Latest experiments" below.
   - Club section: put the newsletter form directly under the body text on the left, then "Or just talk to us" under the form. Do the same on mobile.
5. **Work → Blog** (needed for the Home "Latest experiments" cards):
   - Rename the current Portfolio page to "Work (old)", change its slug to /work-old, and move it to Not linked.
   - Create a **Blog** page "Work" at /work, in the nav where the old one was.
   - Layout: grid, 3 columns. Show thumbnail, title, excerpt and category. Categories: Tools, Apps, Games, Software.
   - Add one **draft** post "Coming soon".
   - Above the blog, if the layout allows it, add an intro from copy.md ("// THE ARCHIVE", "Everything we've shipped.", body text).
   - Home "Latest experiments": add a Summary block (source: Work, grid, 3 items) under the heading. It's fine if it stays empty until a post is published.
6. **Vault page:**
   - Hero: add space above the label (2–3 empty grid rows), so it doesn't touch the header. Do the same on /whitelist.
   - **Stat row:** put it in its own short section with the **Dark** theme, so it reads as a panel. 5 columns side by side. Shorten Verdicts to "0 · 0" with the label "Verdicts (right · wrong)".
   - **How it works:** 4 steps side by side in 4 columns (number + title + text in each).
   - **Three layers:** 3 columns side by side.
   - Decision log row → `WEEK 1 · Vault opened · 2 / 2 keys`. Keep Decisions at 0.
7. **Phone layout (mobile editor), on Home, Vault, About and Contact:**
   - Leave at least one empty row between a button and the next label.
   - Leave space between each stat value and the next label.
   - Footer order: tagline → emails → © line.
8. **Check:** screenshot every page on desktop and phone into `screenshots/round-4/`, write `REPORT.md`, then commit and push.
