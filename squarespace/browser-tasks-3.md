# Round 3 — Vault + Whitelist pages (Chrome session brief)

First `git pull`. Sources: `fund/website.md` (page copy), `fund/whitelist.md` (full rules text).
Same rules as before: Black theme, no red text, no deletions of existing pages, don't publish.
Images (`brand/lives/lives-9.png`, `brand/lives/lives-grid-9.png`, `brand/vault-locked.png`): **I upload them myself.** Leave empty image blocks where they go.

1. **Navigation:** Work · Vault · About · Contact.
2. **New page "Vault",** slug /vault. Build sections 1–8 from `fund/website.md` → "/vault":
   - Stat row: 5 columns (Seats "2 / 21", Weeks "1", Decisions "0", Verdicts "0 right · 0 wrong", Lives = empty image block).
   - Decision log: one text line per decision. Use █ characters for redacted parts. For now, one row: `SHASE-P-001 · ████████ · Vault opened · 2 / 2 keys`.
   - "What members see": heading and text, plus an empty image block (wide).
   - Both buttons "Request an invitation" → /contact.
3. **New page "Whitelist",** slug /whitelist, **not in the navigation** (linked from /vault).
   - Intro and meta line from `fund/website.md` → "/whitelist".
   - Then the full text of `fund/whitelist.md`: each Article an H3, each rule its own paragraph. Remove the closing "Draft…" note.
   - Put Articles 6 and 7 in their own section with the Dark theme, so they stand out.
4. **Footer:** add a small "Whitelist" link next to Impressum.
5. **Check:** screenshot /vault and /whitelist on desktop and phone, save them to `screenshots/round-3/`, commit and push.
