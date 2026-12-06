# Round 3 report (browser-tasks-2.md + browser-tasks-3.md)

Every step was saved in the Squarespace editor. Nothing was published, no page was deleted, and billing was not touched. Wherever an image goes, there is an empty image block for you to fill.

## browser-tasks-2 (redesign)
Every step was already done in round 2 (see `../round-2/REPORT.md`), so nothing was redone. The round-2 gaps listed in that report still apply.

## browser-tasks-3 (Vault and Whitelist)
1. **Navigation:** Work · Vault · About · Contact. /whitelist is not in the nav.
2. **Vault (/vault):** sections 1–8 from `fund/website.md`, all on the Black theme, with no red text.
   - Hero: label, H1, body, "Read the Whitelist" → /whitelist and "Request an invitation" → /contact.
   - Stat row with 5 columns:
     - Seats: 2 / 21
     - Weeks running: 1
     - Decisions: 0
     - Verdicts: 0 right · 0 wrong
     - Lives: empty image block
   - Below the row: the "Updated every Sunday…" line.
   - How it works (1–4), Three layers, Nine Lives (with an empty image block for the grid), Decisions with one row: `SHASE-P-001 · ████████ · Vault opened · 2 / 2 keys`.
   - What members see: a wide empty image block.
   - By invitation: "Request an invitation" → /contact, plus the fine print.
3. **Whitelist (/whitelist):** label "// The Whitelist · v0.1", the H1 "The rules.", the intro, and the meta line with the SHA-256 of `fund/whitelist.md` (c175e618…477f5b). That matches the committed LF file.
   - The full text follows: each Article is an H3 and each rule its own paragraph.
   - The closing "Draft…" note is removed.
   - Articles 6–7 sit in their own section on the Dark theme.
4. **Footer:** a small "Whitelist" link sits after Impressum, on every page.

## Not done / needs a human
- **Images to upload** (empty blocks are in place):
  - `lives-9` in the Vault stat row
  - `lives-grid-9` in the Nine Lives section
  - `vault-locked` as the wide "What members see" teaser

  Empty image blocks show nothing on the live page; they only appear in the editor.
- **"operations.md" is now a live link.** In Whitelist rule 2.3, Squarespace turned the text "operations.md" into a link to `http://operations.md`, an unrelated outside website (.md is Moldova's domain). Remove the link in the editor: select the word, open the link menu and remove it. Or change the text to "the operations notes".
- **"[date]" placeholder** in the Whitelist meta line ("In force since [date]"). Fill it in when the rules take effect.
- **Decisions count:** `website.md` says "[1]" but the brief says "0". I used 0, while the decision log shows one row (SHASE-P-001). Pick one.
- **Dark theme background:** to make the Articles 6–7 section visibly different from Black, the Dark 1 theme background is now #141416 (palette Dark accent). Any other section using Dark 1 changes with it; none does today.
- **"Previous versions: none yet."** is my wording for the closing line, which replaced the Draft note. Change it if you like.

## Layout nits seen in the screenshots
- Paragraph 3 renders in uppercase with wide spacing because of the custom CSS. That affects labels, the meta line, the stat-row footnote, the fine print and the Whitelist closing line. It reads fine for labels; for whole sentences you may prefer a non-uppercase style.
- On desktop the Verdicts value ("0 right · 0 wrong") is wide. At narrower desktop widths it wraps onto 2 lines.
- The page labels (e.g. "// THE VAULT") sit right under the header on Vault and Whitelist.
- **On phone:**
  - The stat row stacks into one column, and each label sits close to the value above it.
  - Section labels ("// THREE LAYERS", "// NINE LIVES", "// WHAT MEMBERS SEE") hug the text above them. Add a little top spacing in the mobile layout view.
  - The Vault hero's second button touches the "SEATS" label.
- The Home hero now shows the logo image you uploaded.

## Screenshots
All shots are full-page, taken in Squarespace preview mode.
- **Desktop** (1568 px wide, saved at 941 px): `01-desktop-home` … `06-desktop-whitelist`
- **Phone** (390 px): `07-phone-home` … `12-phone-whitelist`

The order in each set is Home, Work, Vault, About, Contact, Whitelist.
