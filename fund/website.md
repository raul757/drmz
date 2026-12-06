# SHASE Vault on shasedrmz.org — pages & copy

Navigation becomes: **Work · Vault · About · Contact** + [Join the club]

Two public pages: **/vault** (the record) and **/whitelist** (the rules).
Everything else (proposals, votes, the Catalogue, the ledger detail) lives in Discord, members only.

Tone rule: this page is a **record, not an offer**. No returns, no "invest with us".

---

## /vault

Disclosure rule (Whitelist Art. 9): **show the grin, hide the cat.** The public sees behavior
(seats, lives, verdicts, redacted decisions), never money, positions or addresses.

### 1 · Hero
- Label: `// THE VAULT`
- **H1:** Money with nine lives.
- Body: A shared vault, owned and run by its members. Every decision is voted on. Every move needs every key. The rules are public. The rest is for members.
- Buttons: **Read the Whitelist** → /whitelist · **Request an invitation** → /contact

### 2 · The record (stat row, updated every Sunday)
| Seats | Weeks running | Decisions | Verdicts | Lives |
|---|---|---|---|---|
| [2] / 21 | [1] | [1] | [— right · — wrong] | 9 eyes (lost lives dimmed) |
Small line: Updated every Sunday. Vault value and positions are visible to members only.

### 3 · How it works (4 steps)
1. **Contribute:** every member adds a fixed amount every week. Contributions buy units at that week's price, so newcomers never get a share of earlier gains.
2. **Propose:** anyone can propose a move, with a thesis, an exit and a pre-mortem. Someone is always assigned to argue against it.
3. **Vote with your key:** a trade executes only when every member signs. The vote and the transaction are the same act.
4. **Review:** every closed position gets a verdict: right, lucky, unlucky or wrong. Lucky counts as a mistake.

### 4 · Three layers
- **The Whitelist:** the rules. Rigid, public, fingerprinted.
- **The Catalogue:** the playbook. Members only.
- **Proposals:** the moves. Members only, declassified later.

### 5 · Nine Lives
- **H2:** The cat rule.
- Body: The Vault starts with nine lives. A decision that loses more than 2% of the Vault costs a life. A clean quarter earns one back. At three lives, leverage is off. At zero, everything goes to stablecoins and the cat sleeps for 30 days.

### 6 · Decisions (redacted log)
- **H2:** The record, redacted.
- Body: Every decision is logged here. What we bought stays hidden for 90 days. How it turned out doesn't.
- Rows: `SHASE-P-001 · ████████ · Executed · [date] · Verdict: open`
  After 90 days: `SHASE-P-001 · ETH · ███ · Executed · [date] · Verdict: Right`

### 7 · What members see (locked teaser)
- **H2:** Inside the Vault.
- A blurred/redacted panel with four tiles: **Value** ████ · **Positions** ████ · **The Catalogue** ████ · **Live votes** ████
- Body: Members see everything: the money, the moves, the playbook and every vote as it happens.

### 8 · Closing
- **H2:** 21 seats. By invitation.
- Body: The Vault doesn't take outside money and isn't open to the public. If you want in, start by building with us.
- Button: **Request an invitation** → /contact
- Fine print: This page is a public record of a private members' club. It isn't an offer, investment advice or a solicitation. Members can lose everything they contribute.

---

## /whitelist

- Label: `// THE WHITELIST · v0.1`
- **H1:** The rules.
- Body: The founding rules of the SHASE Vault. They say who decides, how, and what can never happen. They're short on purpose and hard to change on purpose.
- Meta line (small): Version 0.1 · Draft, not yet in force · SHA-256 `cb1a3dd3…827a9c`
  (fingerprint of fund/whitelist.md; recompute and update on every version)
- Then the full text of `fund/whitelist.md`: each Article as an **H3**, each rule as a paragraph.
  Hard limits (Article 6) and the exit right (Article 7) in a slightly highlighted box (surface background).
- Footer of the page: "Changes are published as a diff and take effect after 7 days. Previous versions: [list]."

---

## Building it in Squarespace (day 1, no code)
- /vault: normal page, Black theme. The stat row is 5 text blocks, edited by hand on Sundays.
  The redacted bars are the █ character in a text block. The locked teaser is an image (`brand/vault-locked.png`).
  The lives row is an image block with the eyes graphic. Upload `brand/lives/lives-9.png` (row, for the stat bar) and `brand/lives/lives-grid-9.png` (3×3, for the Nine Lives section); swap
  in a new image when a life is lost.
- /whitelist: normal page, text blocks. Paragraph 3 for the meta line.
- **Later (Core plan or a subdomain):** a live widget reading the Vault's on-chain balance, so the record updates itself.
