# SHASE Vault — how it runs
### Infrastructure, the weekly ritual, the roadmap, and the legal guardrails · draft

---

## The idea in one picture

```
   LAW            POLICY           ACTION            ENFORCEMENT
 Whitelist  →    Catalogue   →    Proposals    →    The Vault (multisig)
 rigid, rare     living, quarterly weekly votes      code: no signatures, no move
```
Like a small state: a constitution, laws, daily decisions, and a court that can't be bribed,
because the court is code. Unanimity isn't a feature you build: in a multisig where every
member holds a key, **the vote and the transaction are the same act.**

---

## Day 1 setup (two founders, about one evening)

| # | What | Tool | Why |
|---|---|---|---|
| 1 | Sign a one-page partnership agreement that adopts the Whitelist | Paper or PDF, both sign | Gives the Vault a legal owner: the two of you, together |
| 2 | Buy two hardware wallets | Ledger or Trezor, one each | Keys never live on a phone or laptop |
| 3 | Create **the Vault**: a Safe multisig on **Base** (cheap fees), **2-of-3** | Safe{Wallet} (app.safe.global) | Signer 1 Raul, signer 2 Dennis, signer 3 a **cold backup key** split between you (each holds half, stored apart). If one device dies, the money isn't frozen forever, and still no one can move it alone. |
| 4 | Create **the Treasury**: second Safe, same signers | Safe{Wallet} | Entry fees and costs, kept apart from investments |
| 5 | Set up the clubhouse | **Discord** server | Forums, roles and bots beat Telegram for structure. Use Telegram only for push alerts. |
| 6 | Set up the ledger + live tracker | Google Sheet for units and unit price · `tracker/` for the live history | Every movement paired with a member or proposal, members only |
| 7 | Send the first contribution | $50 USDC each → Vault | Units issued at $1.00 |
| 8 | Publish the Vault page and the Whitelist on shasedrmz.org | Squarespace (see website.md) | Public face: behavior, not money (Whitelist Art. 9) |

### Discord channels
- `#lobby`: talk
- `#signals`: links only, one line each, tagged [data] [news] [opinion]
- `#proposals` (**forum channel**): one thread per proposal, using the Catalogue template
- `#votes`: a bot posts each pending Safe transaction; members sign, and the bot confirms
- `#ledger`: the weekly unit price, contributions, Nine Lives count
- `#reviews`: one thread per closed position, with its verdict
- `#whitelist` and `#catalogue`: read-only, pinned current versions, plus a thread for proposed changes

---

## The weekly ritual: "the Monday grin"

| When (UTC) | What |
|---|---|
| **Sunday 20:00** | Unit price snapshot. The Devil's Advocate posts the signals digest. |
| **Monday 00:00** | Contribution deadline ($50 each). |
| **Mon–Tue** | Proposals opened in `#proposals`, with a 48h discussion window. The Devil's Advocate writes counter-cases. |
| **Wednesday** | Voting: the transaction is queued in the Safe, and each member signs (= votes yes) or doesn't. |
| **Thursday** | Executes automatically once all signatures are in. If anyone didn't sign, it doesn't execute, which is a no. |
| **Rolling** | Closed positions get their verdict in `#reviews` within 7 days. |
| **First Sunday of the month** | 30-minute call: review all open positions. |
| **Quarterly** | Full review: Nine Lives count, Catalogue revision, roadmap. |

---

## The bot, honestly

You asked for "an investing bot no one has separate control over". Here's how to get there safely, in three steps:

**Phase 1 (day 1, 2–5 members): no bot. The multisig is the bot.**
Trades are queued in the Safe and executed through its built-in apps (e.g. CoW Swap for spot trades).
No one has separate control, because a transaction physically can't execute without every signature.
For leverage, use only venues you've tested with a small amount through the Safe first.

**Phase 2 (about 5–10 members): a helper bot, no power.**
A Discord bot that posts pending Safe transactions, chases missing signatures and contributions,
posts the unit price and keeps the ledger. It reads everything and can move nothing.

**Phase 3 (growth phase): an executor bot with handcuffs.**
- **Votes happen on Snapshot.** It's free, and members vote with their wallets. Use a private/shielded voting setting or a members-only space, so votes aren't visible to the public (Whitelist Art. 9).
- **Passed votes are executed by a module attached to the Safe** (e.g. UMA's oSnap, which executes Snapshot results on-chain).
- **The bot's permissions are limited** with a roles module (e.g. Zodiac Roles). It can only call approved contracts, only trade assets on the list, and only within size limits.
- **At that point the Whitelist is literally code.** The bot can't break the rules because the rules are its permissions.

Build Phase 3 only once there's enough money and enough members to justify an audit-level review of the setup.

---

## Accounting (units)
- Unit price = Vault value ÷ units outstanding. The first unit costs $1.00.
- Each $50 contribution buys $50 ÷ unit price in units.
- Exits are paid at units × unit price.
- Example: in week 30 the unit price is $1.20. Raul's $50 buys 41.67 units. A new member joining
  that week also gets 41.67 units for $50 and doesn't share in weeks 1–29's gains.
- The ledger sheet has one row per week: date, Vault value, units outstanding, unit price, contributions, decisions, lives.

---

## Legal guardrails (read before member #3)
This is a design, not legal advice. Have a lawyer check it, but here's why the design already points in the right direction:

1. **Active participation is everything.** Money pooled with other people and managed by
   someone else, following a fixed strategy, is generally a regulated investment fund (in Germany an
   AIF under the KAGB, which needs BaFin authorization; in the US, very likely a security).
   Investment clubs where **every member really takes part in every decision** are generally treated
   differently. Unanimous signing, mandatory voting and no passive members (Whitelist 2.3, 4.2)
   are the strongest features you have here. Keep them real, not decorative.
2. **The Whitelist must stay rules, not a strategy.** A fixed investment strategy set in advance
   is one of the things that makes a club look like a fund. That's another reason the
   strategy belongs in the Catalogue, decided by the members, and the Whitelist only sets
   process and limits.
3. **Don't advertise it as an investment.** On the public site: a record and a concept, no
   returns, no "join our fund", no performance marketing. Members come by invitation (Whitelist 2.1).
4. **Cross-border members multiply the rules.** Every new country, the US especially, adds its
   own securities and tax rules. Founding phase: you two only. Get advice before anyone else's money comes in.
5. **Tax:** a partnership's gains are usually taxed per member in their own country. Keep the ledger clean from day 1.
6. **On- and off-ramps:** buy USDC through a regulated exchange in your own name, then send it to the Vault. Never route other people's money through a personal account.

---

## Disclosure ladder (who sees what, over time)

| | Phase 1 · Open door (2–5 members) | Phase 2 · The veil (6–21) | Phase 3 · Closed (full) |
|---|---|---|---|
| Whitelist | Public, full | Public, full | Public, full |
| Seats, weeks, lives | Public | Public | Seats only |
| Verdict record | Public, per decision | Public, totals only | Hidden |
| Decision log | Redacted, declassified after 90 days | Redacted, after 180 days | Hidden |
| Founders | Public (Raul, Dennis) | Public | Public |
| Vault value, positions, address | Members only | Members only | Members only |
| Catalogue, proposals, votes | Members only | Members only | Members only |

The logic: early on, openness is the marketing. People join something they can see working.
As seats fill up, the less outsiders can see, the more the seats are worth. The rules are the one
thing that stays fully public in every phase, because the rules are what people trust.

## Roadmap
- **Week 0:** setup above, first contributions, Vault page live.
- **Weeks 1–12:** founding phase. Weekly ritual, first verdicts, first quarterly review.
- **Month 3:** legal check, then decide on opening to members #3–5 (invitation only).
- **Member 6:** switch to the growth-phase rules (Snapshot, ⅔ majority, Ragequit), plus the Phase 2 bot.
- **Later:** Phase 3 executor, members-only area on the site, and an on-chain dashboard on vault.shasedrmz.org.
