# THE WHITELIST
### The founding rules of the SHASE Vault · v0.1 (draft) · not yet in force

> The Whitelist is the rigid layer. It says **who** may decide, **how** decisions are made,
> and **what can never happen**, whatever the vote. It doesn't say what to buy; the Catalogue
> covers that. Short on purpose, hard to change on purpose.

---

## Article 0 — Purpose
0.1 The SHASE Vault is a shared pool of money owned by its members and managed by all of them together.
0.2 Its purpose is to learn, decide and grow together. Profit is welcome but never promised.
0.3 Every member can lose everything they put in. Every member joins knowing that.

## Article 1 — The three layers
1.1 **The Whitelist** (this document): membership, decision rules, hard limits, exit rights. It changes only under Article 11.
1.2 **The Catalogue**: the living playbook (asset list, leverage policy, proposal format, sources). It changes by ordinary vote and is reviewed every quarter.
1.3 **Proposals**: single investment decisions, voted on every week.
1.4 If the layers conflict, the higher layer wins: Whitelist over Catalogue over Proposals. The Vault's code enforces the Whitelist wherever it can (Article 5).

## Article 2 — Membership
2.1 Membership is **by invitation only**. A candidate needs a sponsor who is already a member, and the approval of the members under Article 4.
2.2 The Vault has **at most 21 members**. Small enough that everyone knows everyone.
2.3 Every member must **actively take part**: read proposals, vote, and review. The Vault has no passive investors. *(This is the core of the club, and also its likely legal foundation. See operations.md, Legal.)*
2.4 **Entry fee:** a one-time **$200**. It goes to the **Treasury** (Article 10), never into the Vault, and buys no units. It is the price of admission and pays for the infrastructure.
2.5 **Inactive status:** a member who misses 3 votes in a row, or 4 contributions in a row, becomes inactive. Inactive members keep their units but lose their vote. After 8 weeks of inactivity, they are exited under Article 7.

## Article 3 — Contributions and units
3.1 Every active member contributes **$50 per week** in USDC to the Vault, by **Monday 00:00 UTC**.
3.2 Contributions buy **units** at the current unit price (NAV per unit). The first unit price is $1.00.
  *Why units: someone who joins in month 10 must not own a share of profits made in months 1–9.*
3.3 **Unit price** = total Vault value ÷ units outstanding. It is calculated every Sunday 20:00 UTC and published.
3.4 A missed contribution may be made up within 2 weeks. After that it is simply missed and counts toward Article 2.5.
3.5 Only weekly contributions add money to the Vault. No member may add a large lump sum to buy influence or a bigger share.

## Article 4 — How decisions are made
4.1 **One member, one vote**, regardless of how many units they hold. This is a club, not a company.
4.2 **Founding phase (2–5 members): unanimity.** Every proposal needs every active member's approval. Each approval is a signature on the Vault (Article 5), so the vote **is** the transaction.
4.3 **Growth phase (6–21 members):** a proposal passes with **⅔ of votes cast** and a **quorum of 75%** of active members, followed by a **24-hour Ragequit window** (Article 7.3).
4.4 **Rhythm:** a proposal is open for discussion for at least 48 hours and for voting for 24 hours. Emergencies (Article 6.6) can skip the discussion window but never the vote.
4.5 **The Devil's Advocate:** each week one member, in rotation, must write the strongest case **against** every open proposal. A proposal with no counter-case cannot be voted on.
4.6 New members, exits forced under 2.5, and Catalogue changes are decided under the same rules as proposals.

## Article 5 — Custody and execution
5.1 All Vault money sits in **one multisignature wallet** (the Vault). **No single person can move funds.** Ever.
5.2 In the founding phase every member is a signer, and a transaction executes only when **all** have signed.
5.3 The Vault never uses custodial accounts, personal exchange accounts or personal wallets, not even temporarily.
5.4 Every transaction must reference a passed proposal by its ID. A transaction without one is invalid, and any member may refuse to sign it.
5.5 Automation (bots, modules) may only act within permissions that encode this Whitelist, and only on proposals that have passed. A bot is a pair of hands, never a mind.

## Article 6 — Hard limits (no vote can override these)
6.1 **Max position:** no single asset above **25% of the Vault**. Exceptions: BTC, ETH and stablecoins, up to 50% each.
6.2 **Reserve:** at least **20% of the Vault** stays in stablecoins at all times.
6.3 **Leverage:** at most **3× on any position**. Total exposure at most **1.5× the Vault's value**.
6.4 **Risk per decision:** a single proposal may risk at most **5% of the Vault** (its loss if the stop is hit).
6.5 **Never:** lend Vault money to members or anyone else, borrow outside whitelisted leverage, buy assets that aren't on the Catalogue, or sell options without owning what backs them.
6.6 **Emergency:** if a position breaks a limit because prices moved, any member may propose an immediate fix. It still needs the normal approval threshold.
6.7 **Nine Lives** *(the cat rule):* the Vault starts with **9 lives**.
  - It **loses a life** whenever one decision closes with a loss above **2% of the Vault**.
  - It **regains a life** after every full quarter with no lost lives (maximum 9).
  - At **3 lives**, all leverage is closed and new positions are limited to Core assets.
  - At **0 lives**, the Vault moves fully to stablecoins and **the cat sleeps** for 30 days. No trading. The Catalogue must be rewritten before the Vault wakes up.
6.8 **Drawdown brake:** if the Vault falls **35% below its all-time high**, the cat sleeps for 14 days, whatever its lives.

## Article 7 — Leaving (the sacred right)
7.1 Any member may leave **at any time, for any reason**.
7.2 A leaving member's units are redeemed at the next published unit price. They are paid within 7 days in stablecoins, or in kind on request.
  - **Early exit:** members who leave within their first 6 months pay a 3% exit fee. The fee stays in the Vault for the remaining members.
7.3 **Ragequit** (growth phase): after a proposal passes, anyone who voted against it may exit at the **pre-trade** unit price, before it executes. No one is ever forced into a trade they rejected.
7.4 Exit rights cannot be suspended, not even while the cat sleeps.

## Article 8 — Review
8.1 Every proposal states its thesis, its exit, and how it could fail (a pre-mortem). Every closed position gets a written **verdict**: right, wrong, lucky or unlucky, and why.
8.2 **Monthly:** all members review all open positions together.
8.3 **Quarterly:** a full review, the Nine Lives count, and a Catalogue revision vote.
8.4 Each member's track record (proposals made, verdicts) is recorded. It earns respect, never extra votes or money.

## Article 9 — Disclosure: show the grin, hide the cat
9.1 **Principle:** the public sees how the Vault *behaves*, never how much it *holds*. Money, positions and keys stay inside.
9.2 **Always public:** this Whitelist in full, the number of seats taken (e.g. 2 / 21), weeks running, the Nine Lives count, how many decisions have been made, and their verdict record (right / lucky / unlucky / wrong).
9.3 **Public, but redacted:** the decision log shows each decision's ID, date, outcome and verdict, with the asset and size blacked out. **A decision is declassified** (asset revealed, size still hidden) **after 90 days.** Members may vote to extend this delay as the club grows.
9.4 **Members only, always:** Vault value, unit price, positions, the Vault and Treasury addresses, the Catalogue, open proposals and votes, each member's units, and the ledger.
9.5 **Identities:** founders may be public. Other members are anonymous unless they choose otherwise.
9.6 **Candidates** may be shown proof of the Vault (for example a live view of its balance) privately, by a member, once they have been invited. Never in public.
9.7 What is published is a record, not an offer. The Vault doesn't solicit investment, doesn't publish returns, and doesn't promise any.

## Article 10 — Treasury
10.1 Entry fees go to a separate Treasury wallet, which also needs multiple signatures.
10.2 The Treasury pays for infrastructure only: domain, tools, transaction fees, legal advice. It is never invested.
10.3 The Treasury's balance and spending are visible to all members.

## Article 11 — Changing the Whitelist
11.1 Founding phase: unanimity. Growth phase: **80%** of all active members.
11.2 Every change is published as a written diff with a version number, and takes effect after a **7-day timelock**. During the timelock, any member may leave at the old rules.
11.3 **Articles 6 and 7 can only change with 100% of active members.**
11.4 Each version is fingerprinted (SHA-256 hash), and the fingerprint is published. Anyone can check that the rules haven't been quietly edited.

## Article 12 — Dissolution
12.1 The Vault dissolves by unanimous vote, or automatically when fewer than 2 active members remain.
12.2 On dissolution, positions are closed within 30 days. Everything is paid out according to units held, and leftover Treasury funds are split equally among members.

---
*Draft. Not legal, tax or financial advice. Before money from anyone other than the two founders
enters the Vault, have these rules reviewed by a lawyer in each member's country.*
