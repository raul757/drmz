# SHASE Vault on shasedrmz.org — pages & copy

Navigation becomes: **Work · Vault · About · Contact** + [Join the club]

Two public pages: **/vault** (the record) and **/whitelist** (the rules).
Everything else (proposals, votes, the Catalogue, the ledger detail) lives in Discord, members only.

Tone rule: this page is a **record, not an offer**. No returns, no "invest with us".

---

## /vault

### 1 · Hero
- Label: `// THE VAULT`
- **H1:** Money with nine lives.
- Body: A shared vault, owned and run by its members. Every decision is voted on. Every move needs every key. Every rule is public.
- Buttons: **Read the Whitelist** → /whitelist · **Verify on-chain** → [block explorer link to the Vault address]

### 2 · The record (stat row, updated every Sunday)
| Vault value | Unit price | Members | Weeks running | Lives |
|---|---|---|---|---|
| $[100] | $[1.00] | [2] | [1] | 9 eyes (lost lives shown dimmed) |
Small line: Last updated [date] · Source: the Vault's public address

### 3 · How it works (4 steps)
1. **Contribute:** every member adds $50 a week. Contributions buy units at that week's price, so newcomers never get a share of earlier gains.
2. **Propose:** anyone can propose a move, with a thesis, an exit and a pre-mortem. Someone is always assigned to argue against it.
3. **Vote with your key:** the Vault is a multisig wallet. A trade executes only when every member signs. The vote and the transaction are the same act.
4. **Review:** every closed position gets a verdict: right, lucky, unlucky or wrong. Lucky counts as a mistake.

### 4 · Three layers
- **The Whitelist:** the rules. Rigid, public, fingerprinted. Changes need near-total agreement and a 7-day wait.
- **The Catalogue:** the playbook. Assets, leverage, sources. Members revise it every quarter.
- **Proposals:** the moves. Voted on every week.

### 5 · Nine Lives
- **H2:** The cat rule.
- Body: The Vault starts with nine lives. A decision that loses more than 2% of the Vault costs a life. A clean quarter earns one back. At three lives, leverage is off. At zero, everything goes to stablecoins and the cat sleeps for 30 days.

### 6 · Decisions (latest 5; manual list on day 1)
`SHASE-P-001 · BUY ETH · 30% · Executed [date]` …

### 7 · Closing
- **H2:** Members only. By invitation.
- Body: The Vault isn't open to the public and doesn't accept outside money. If you want to build with us, start with the club.
- Button: **Join the waitlist** → /contact
- Fine print: This page is a public record of a private members' club. It isn't an offer, investment advice or a solicitation. Past results say nothing about the future. Members can lose everything they contribute.

---

## /whitelist

- Label: `// THE WHITELIST · v0.1`
- **H1:** The rules.
- Body: The founding rules of the SHASE Vault. They say who decides, how, and what can never happen. They're short on purpose and hard to change on purpose.
- Meta line (small): Version 0.1 · In force since [date] · SHA-256 `5df8185a…25aa`
  (fingerprint of fund/whitelist.md; recompute and update on every version)
- Then the full text of `fund/whitelist.md`: each Article as an **H3**, each rule as a paragraph.
  Hard limits (Article 6) and the exit right (Article 7) in a slightly highlighted box (surface background).
- Footer of the page: "Changes are published as a diff and take effect after 7 days. Previous versions: [list]."

---

## Building it in Squarespace (day 1, no code)
- /vault: normal page, Black theme. The stat row is 5 text blocks, edited by hand on Sundays.
  The lives row is an image block with the eyes graphic. Upload `brand/lives/lives-9.png` (row, for the stat bar) and `brand/lives/lives-grid-9.png` (3×3, for the Nine Lives section); swap
  in a new image when a life is lost.
- /whitelist: normal page, text blocks. Paragraph 3 for the meta line.
- **Later (Core plan or a subdomain):** a live widget reading the Vault's on-chain balance, so the record updates itself.
